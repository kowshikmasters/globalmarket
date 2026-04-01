import pool from '../db'
import redisClient from '../redis'

interface FlagRow {
  id: string
  flag_key: string
  enabled: boolean
  variants: Record<string, string>
  created_at: Date
}

export async function getFlag(flagKey: string): Promise<FlagRow | null> {
  const cacheKey = `flag:${flagKey}`

  try {
    if (redisClient.isReady) {
      const cached = await redisClient.get(cacheKey)
      if (cached !== null) return JSON.parse(cached) as FlagRow
    }
  } catch {
    // fall through to DB
  }

  const result = await pool.query<FlagRow>(
    'SELECT * FROM feature_flags WHERE flag_key = $1',
    [flagKey]
  )
  const flag = result.rows[0] ?? null

  if (flag) {
    try {
      if (redisClient.isReady) {
        await redisClient.setEx(cacheKey, 60, JSON.stringify(flag))
      }
    } catch {
      // ignore cache write failures
    }
  }

  return flag
}

export async function assignVariant(
  flagKey: string,
  sessionId: string
): Promise<{ variant: string; isNew: boolean }> {
  // Check for existing sticky assignment
  const existing = await pool.query<{ variant: string }>(
    'SELECT variant FROM flag_assignments WHERE flag_key = $1 AND session_id = $2',
    [flagKey, sessionId]
  )

  if (existing.rows.length > 0) {
    return { variant: existing.rows[0].variant, isNew: false }
  }

  // Need to assign — get the flag config
  const flag = await getFlag(flagKey)
  if (!flag || !flag.enabled) {
    return { variant: 'control', isNew: false }
  }

  // Random equal-weight selection from variant keys
  const variantKeys = Object.keys(flag.variants)
  const chosen = variantKeys[Math.floor(Math.random() * variantKeys.length)]

  // Insert with ON CONFLICT DO NOTHING to handle concurrent requests safely
  await pool.query(
    `INSERT INTO flag_assignments (flag_key, session_id, variant)
     VALUES ($1, $2, $3)
     ON CONFLICT (flag_key, session_id) DO NOTHING`,
    [flagKey, sessionId, chosen]
  )

  // Re-read to get the actual persisted variant (race condition safe)
  const assigned = await pool.query<{ variant: string }>(
    'SELECT variant FROM flag_assignments WHERE flag_key = $1 AND session_id = $2',
    [flagKey, sessionId]
  )

  return { variant: assigned.rows[0].variant, isNew: true }
}

export async function getAssignmentStats(
  flagKey: string
): Promise<Record<string, number>> {
  const result = await pool.query<{ variant: string; count: string }>(
    `SELECT variant, count(*)::int AS count
     FROM flag_assignments
     WHERE flag_key = $1
     GROUP BY variant`,
    [flagKey]
  )

  return Object.fromEntries(result.rows.map((r) => [r.variant, Number(r.count)]))
}
