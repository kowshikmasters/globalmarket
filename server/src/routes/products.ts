import { Router, Request, Response } from 'express'
import pool from '../db'
import { Product } from '../../../shared/types/product'
import { cacheMiddleware } from '../middleware/cache'

const router = Router()

const VALID_LOCALES = ['en', 'es'] as const
const VALID_CATEGORIES = ['electronics', 'clothing', 'home', 'outdoor'] as const

const CURRENCY: Record<string, { code: string; rate: number }> = {
  en: { code: 'USD', rate: 1 },
  es: { code: 'EUR', rate: 0.92 },
}

function toProduct(row: Record<string, unknown>, locale: string): Product {
  const { code, rate } = CURRENCY[locale]
  return {
    id: row.id as string,
    name: (locale === 'es' ? row.name_es : row.name_en) as string,
    description: (locale === 'es' ? row.description_es : row.description_en) as string,
    price: Math.round(Number(row.price_usd) * rate * 100) / 100,
    currency: code,
    category: row.category as string,
    imageUrl: (row.image_url ?? '') as string,
    createdAt: (row.created_at as Date).toISOString(),
  }
}

// GET /api/products
router.get(
  '/',
  cacheMiddleware(300, (req) => {
    const { locale = 'en', category = '', search = '', page = '1', limit = '12', search_mode = 'basic' } = req.query as Record<string, string>
    return `products:${locale}:${category}:${search}:${page}:${limit}:${search_mode}`
  }),
  async (req: Request, res: Response): Promise<void> => {
  const localeParam = (req.query.locale as string | undefined) ?? req.locale ?? 'en'
  const categoryParam = req.query.category as string | undefined
  const searchParam = req.query.search as string | undefined
  const pageParam = req.query.page as string | undefined
  const limitParam = req.query.limit as string | undefined
  const searchMode = (req.query.search_mode as string | undefined) === 'fuzzy' ? 'fuzzy' : 'basic'

  // Validate locale
  if (!VALID_LOCALES.includes(localeParam as (typeof VALID_LOCALES)[number])) {
    res.status(400).json({ error: `Invalid locale. Must be one of: ${VALID_LOCALES.join(', ')}` })
    return
  }
  const locale = localeParam as string

  // Validate category
  if (categoryParam !== undefined && !VALID_CATEGORIES.includes(categoryParam as (typeof VALID_CATEGORIES)[number])) {
    res.status(400).json({ error: `Invalid category. Must be one of: ${VALID_CATEGORIES.join(', ')}` })
    return
  }

  // Validate page
  const page = parseInt(pageParam ?? '1', 10)
  if (isNaN(page) || page < 1) {
    res.status(400).json({ error: 'Invalid page. Must be a positive integer.' })
    return
  }

  // Validate limit
  const limit = parseInt(limitParam ?? '12', 10)
  if (isNaN(limit) || limit < 1) {
    res.status(400).json({ error: 'Invalid limit. Must be a positive integer.' })
    return
  }

  const offset = (page - 1) * limit
  const nameCol = locale === 'es' ? 'name_es' : 'name_en'
  const descCol = locale === 'es' ? 'description_es' : 'description_en'

  const params: unknown[] = []
  const conditions: string[] = []

  if (categoryParam) {
    params.push(categoryParam)
    conditions.push(`category = $${params.length}`)
  }

  if (searchParam) {
    if (searchMode === 'fuzzy') {
      params.push(searchParam)
      const idx = params.length
      conditions.push(`(word_similarity($${idx}, ${nameCol}) > 0.3 OR word_similarity($${idx}, ${descCol}) > 0.3)`)
    } else {
      params.push(`%${searchParam}%`)
      conditions.push(`(${nameCol} ILIKE $${params.length} OR ${descCol} ILIKE $${params.length})`)
    }
  }

  const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : ''

  // Count query
  const countResult = await pool.query(
    `SELECT count(*)::int AS total FROM products ${where}`,
    params
  )
  const total: number = countResult.rows[0].total

  // Data query
  params.push(limit)
  params.push(offset)
  const dataResult = await pool.query(
    `SELECT * FROM products ${where} ORDER BY created_at DESC LIMIT $${params.length - 1} OFFSET $${params.length}`,
    params
  )

  res.json({
    products: dataResult.rows.map((r) => toProduct(r, locale)),
    total,
    page,
    totalPages: Math.ceil(total / limit),
  })
  }
)

// GET /api/products/:id
router.get(
  '/:id',
  cacheMiddleware(600, (req) => {
    const locale = (req.query.locale as string) ?? 'en'
    return `product:${req.params.id}:${locale}`
  }),
  async (req: Request, res: Response): Promise<void> => {
  const localeParam = (req.query.locale as string | undefined) ?? req.locale ?? 'en'

  if (!VALID_LOCALES.includes(localeParam as (typeof VALID_LOCALES)[number])) {
    res.status(400).json({ error: `Invalid locale. Must be one of: ${VALID_LOCALES.join(', ')}` })
    return
  }
  const locale = localeParam as string

  const { id } = req.params
  const result = await pool.query('SELECT * FROM products WHERE id = $1', [id])

  if (result.rows.length === 0) {
    res.status(404).json({ error: 'Product not found.' })
    return
  }

  res.json(toProduct(result.rows[0], locale))
  }
)

export default router
