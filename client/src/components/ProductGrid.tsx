import { useTranslation } from 'react-i18next'
import { ProductCard } from './ProductCard'
import type { Product } from '../types/product'

interface ProductGridProps {
  products: Product[]
  layout: 'grid' | 'list'
  loading?: boolean
}

export function ProductGrid({ products, layout, loading }: ProductGridProps) {
  const { t } = useTranslation()

  if (loading) {
    const SkeletonCard = () => layout === 'list' ? (
      <div className="flex gap-4 bg-white rounded-xl border border-slate-100 p-4 animate-pulse">
        <div className="w-24 h-24 bg-slate-200 rounded-lg flex-shrink-0" />
        <div className="flex-1 space-y-2 py-1">
          <div className="h-3 bg-slate-200 rounded w-1/4" />
          <div className="h-4 bg-slate-200 rounded w-3/4" />
          <div className="h-3 bg-slate-200 rounded w-full" />
          <div className="h-3 bg-slate-200 rounded w-5/6" />
        </div>
      </div>
    ) : (
      <div className="bg-white rounded-xl border border-slate-100 overflow-hidden animate-pulse">
        <div className="aspect-[4/3] bg-slate-200" />
        <div className="p-4 space-y-2">
          <div className="h-3 bg-slate-200 rounded w-1/4" />
          <div className="h-4 bg-slate-200 rounded w-3/4" />
          <div className="flex justify-between items-center mt-3">
            <div className="h-5 bg-slate-200 rounded w-1/4" />
            <div className="h-7 bg-slate-200 rounded w-1/4" />
          </div>
        </div>
      </div>
    )

    return (
      <div className={layout === 'grid'
        ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'
        : 'flex flex-col gap-3'
      }>
        {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-slate-400">
        <svg className="w-12 h-12 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <p className="text-sm">{t('noResults')}</p>
      </div>
    )
  }

  return (
    <div className={layout === 'grid'
      ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'
      : 'flex flex-col gap-3'
    }>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} layout={layout} />
      ))}
    </div>
  )
}
