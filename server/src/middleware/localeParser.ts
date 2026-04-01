import { Request, Response, NextFunction } from 'express'

export type SupportedLocale = 'en' | 'es'
const SUPPORTED_LOCALES: SupportedLocale[] = ['en', 'es']

declare global {
  namespace Express {
    interface Request {
      locale: SupportedLocale
    }
  }
}

export function localeParser(req: Request, _res: Response, next: NextFunction): void {
  // Query param takes precedence over Accept-Language header
  const fromQuery = req.query.locale as string | undefined

  if (fromQuery) {
    req.locale = SUPPORTED_LOCALES.includes(fromQuery as SupportedLocale)
      ? (fromQuery as SupportedLocale)
      : 'en'
    next()
    return
  }

  const acceptLanguage = req.headers['accept-language'] ?? ''
  const primary = acceptLanguage.split(',')[0]?.split('-')[0]?.toLowerCase()

  req.locale = SUPPORTED_LOCALES.includes(primary as SupportedLocale)
    ? (primary as SupportedLocale)
    : 'en'

  next()
}
