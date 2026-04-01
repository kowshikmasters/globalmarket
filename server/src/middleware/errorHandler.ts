import { Request, Response, NextFunction } from 'express'

const IS_PROD = process.env.NODE_ENV === 'production'

export function notFoundHandler(req: Request, res: Response): void {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.path}` })
}

export function globalErrorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  console.error('[error]', err.message, IS_PROD ? '' : err.stack)

  const status = (err as { status?: number }).status ?? 500

  res.status(status).json({
    error: IS_PROD ? 'Internal server error' : err.message,
  })
}
