import { Request, Response, NextFunction } from 'express'
import redisClient from '../redis'

type KeyGenerator = (req: Request) => string

export function cacheMiddleware(ttl: number, keyGen: KeyGenerator) {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const key = keyGen(req)

    // Try to serve from cache
    try {
      if (redisClient.isReady) {
        const cached = await redisClient.get(key)
        if (cached !== null) {
          res.setHeader('X-Cache', 'HIT')
          res.setHeader('Content-Type', 'application/json')
          res.send(cached)
          return
        }
      }
    } catch (err) {
      console.warn('[cache] Redis read error, falling through to DB:', (err as Error).message)
    }

    // Cache miss — intercept res.json to cache the response body
    const originalJson = res.json.bind(res)

    res.json = (body: unknown): Response => {
      res.setHeader('X-Cache', 'MISS')

      // Only cache successful responses
      if (res.statusCode >= 200 && res.statusCode < 300) {
        const serialized = JSON.stringify(body)
        redisClient.setEx(key, ttl, serialized).catch((err) => {
          console.warn('[cache] Redis write error:', (err as Error).message)
        })
      }

      return originalJson(body)
    }

    next()
  }
}
