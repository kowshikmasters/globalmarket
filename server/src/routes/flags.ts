import { Router, Request, Response } from 'express'
import { getFlag, assignVariant, getAssignmentStats } from '../services/featureFlags'

const router = Router()

function strParam(v: unknown): string | undefined {
  if (typeof v === 'string') return v
  if (Array.isArray(v) && typeof v[0] === 'string') return v[0]
  return undefined
}

// GET /api/flags/:flagKey
router.get('/:flagKey', async (req: Request, res: Response): Promise<void> => {
  const flagKey = strParam(req.params.flagKey)
  const sessionId = strParam(req.query.session_id)

  if (!flagKey) {
    res.status(400).json({ error: 'Invalid flag key' })
    return
  }

  if (!sessionId) {
    res.status(400).json({ error: 'session_id query param is required' })
    return
  }

  const flag = await getFlag(flagKey)

  if (!flag || !flag.enabled) {
    res.json({ variant: 'control', source: 'default' })
    return
  }

  const { variant, isNew } = await assignVariant(flagKey, sessionId)
  res.json({ variant, source: isNew ? 'assigned' : 'sticky' })
})

// GET /api/flags/:flagKey/stats
router.get('/:flagKey/stats', async (req: Request, res: Response): Promise<void> => {
  const flagKey = strParam(req.params.flagKey)

  if (!flagKey) {
    res.status(400).json({ error: 'Invalid flag key' })
    return
  }

  const stats = await getAssignmentStats(flagKey)
  res.json(stats)
})

export default router
