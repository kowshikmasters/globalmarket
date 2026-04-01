import { useState, useEffect } from 'react'
import apiClient from '../api/client'
import type { Product, ProductsResponse } from '../types/product'

interface UseProductsParams {
  locale: string
  category?: string
  search?: string
  page?: number
  searchMode?: string
}

interface UseProductsResult {
  products: Product[]
  total: number
  totalPages: number
  loading: boolean
  error: string | null
}

export function useProducts({ locale, category, search, page = 1, searchMode }: UseProductsParams): UseProductsResult {
  const [products, setProducts] = useState<Product[]>([])
  const [total, setTotal] = useState(0)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)

    const params: Record<string, string | number> = { page, limit: 12 }
    if (category) params.category = category
    if (search) params.search = search
    if (searchMode) params.search_mode = searchMode

    apiClient
      .get<ProductsResponse>('/products', { params })
      .then((res) => {
        if (!cancelled) {
          setProducts(res.data.products)
          setTotal(res.data.total)
          setTotalPages(res.data.totalPages)
        }
      })
      .catch((err) => {
        if (!cancelled) setError(err.message)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => { cancelled = true }
  }, [locale, category, search, page, searchMode])

  return { products, total, totalPages, loading, error }
}
