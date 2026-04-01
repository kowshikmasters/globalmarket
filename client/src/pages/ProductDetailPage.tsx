import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import apiClient from '../api/client'
import type { Product } from '../types/product'

interface ProductDetailPageProps {
  locale: string
}

export function ProductDetailPage({ locale }: ProductDetailPageProps) {
  const { id } = useParams<{ id: string }>()
  const { t } = useTranslation()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return
    setLoading(true)
    setError(null)

    apiClient
      .get<Product>(`/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch(() => setError('Product not found.'))
      .finally(() => setLoading(false))
  }, [id, locale])

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="animate-pulse space-y-4">
          <div className="h-4 bg-slate-100 rounded w-32" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="aspect-square bg-slate-100 rounded-xl" />
            <div className="space-y-3">
              <div className="h-6 bg-slate-100 rounded w-3/4" />
              <div className="h-4 bg-slate-100 rounded w-full" />
              <div className="h-4 bg-slate-100 rounded w-5/6" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <p className="text-slate-500 mb-4">{error ?? t('noResults')}</p>
        <Link to="/" className="text-indigo-600 hover:underline text-sm">
          {t('product.backToProducts')}
        </Link>
      </div>
    )
  }

  const symbol = t(`currency.${product.currency}`, product.currency)

  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <Link to="/" className="text-sm text-indigo-600 hover:underline mb-6 inline-block">
        {t('product.backToProducts')}
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="aspect-square bg-slate-100 rounded-xl overflow-hidden">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex flex-col">
          <span className="inline-block self-start text-xs font-medium text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full mb-3 capitalize">
            {product.category}
          </span>
          <h1 className="text-2xl font-bold text-slate-900 mb-3">{product.name}</h1>
          <p className="text-slate-600 text-sm leading-relaxed mb-6">{product.description}</p>

          <div className="mt-auto">
            <p className="text-3xl font-bold text-slate-900 mb-4">
              {symbol}{product.price.toFixed(2)}{' '}
              <span className="text-base font-normal text-slate-400">{product.currency}</span>
            </p>
            <button className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition-colors">
              {t('product.addToCart')}
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}
