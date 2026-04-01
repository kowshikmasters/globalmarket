import redisClient from '../redis'

async function deleteByPattern(pattern: string): Promise<number> {
  let deleted = 0
  let cursor = '0'

  do {
    const reply = await redisClient.scan(cursor, { MATCH: pattern, COUNT: 100 })
    cursor = String(reply.cursor)

    if (reply.keys.length > 0) {
      await redisClient.del(reply.keys)
      deleted += reply.keys.length
    }
  } while (cursor !== '0')

  return deleted
}

export async function invalidateProductCache(): Promise<void> {
  if (!redisClient.isReady) {
    console.warn('[cache] Redis not ready, skipping invalidation')
    return
  }

  const [listingCount, detailCount] = await Promise.all([
    deleteByPattern('products:*'),
    deleteByPattern('product:*'),
  ])

  console.log(`[cache] Invalidated ${listingCount} listing keys and ${detailCount} detail keys`)
}
