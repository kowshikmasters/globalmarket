import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import type { Product } from '../types/product'

interface ProductCardProps {
  product: Product
  layout: 'grid' | 'list'
}

export function ProductCard({ product, layout }: ProductCardProps) {
  const { t } = useTranslation()
  const symbol = t(`currency.${product.currency}`, product.currency)
  const formattedPrice = `${symbol}${product.price.toFixed(2)}`

  if (layout === 'list') {
    return (
      <Link
        to={`/products/${product.id}`}
        className="flex gap-4 bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow p-4 group"
      >
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-24 h-24 object-cover rounded-lg flex-shrink-0 bg-slate-100"
        />
        <div className="flex flex-col justify-between flex-1 min-w-0">
          <div>
            <span className="inline-block text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full mb-1 capitalize">
              {product.category}
            </span>
            <h3 className="text-sm font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors line-clamp-1">
              {product.name}
            </h3>
            <p className="text-xs text-slate-500 mt-1 line-clamp-2">{product.description}</p>
          </div>
          <div className="flex items-center justify-between mt-2">
            <span className="text-base font-bold text-slate-900">{formattedPrice}</span>
            <span className="text-xs px-3 py-1.5 bg-indigo-600 text-white rounded-lg font-medium">
              {t('product.addToCart')}
            </span>
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Link
      to={`/products/${product.id}`}
      className="flex flex-col bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden group"
    >
      <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-4 flex flex-col flex-1">
        <span className="inline-block self-start text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full mb-2 capitalize">
          {product.category}
        </span>
        <h3 className="text-sm font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors line-clamp-2 flex-1">
          {product.name}
        </h3>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-base font-bold text-slate-900">{formattedPrice}</span>
          <span className="text-xs px-3 py-1.5 bg-indigo-600 text-white rounded-lg font-medium">
            {t('product.addToCart')}
          </span>
        </div>
      </div>
    </Link>
  )
}
