import { Request, Response, NextFunction } from 'express'

export function timingMiddleware(req: Request, res: Response, next: NextFunction): void {
  const start = Date.now()
  const method = req.method
  const url = req.originalUrl.split('?')[0] // path without query string

  res.on('finish', () => {
    const ms = Date.now() - start
    const cacheStatus = res.getHeader('X-Cache')
    const suffix = cacheStatus ? ` (CACHE ${cacheStatus})` : ''
    console.log(`${method} ${url} — ${ms}ms${suffix}`)
  })

  next()
}
