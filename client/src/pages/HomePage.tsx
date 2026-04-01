import { useState, useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { SearchBar } from '../components/SearchBar'
import { CategoryFilter } from '../components/CategoryFilter'
import { ProductGrid } from '../components/ProductGrid'
import { Pagination } from '../components/Pagination'
import { useProducts } from '../hooks/useProducts'
import { useFeatureFlag } from '../hooks/useFeatureFlag'

interface HomePageProps {
  locale: string
}

export function HomePage({ locale }: HomePageProps) {
  const { t } = useTranslation()
  const [category, setCategory] = useState('')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)

  const { variant: layoutVariant } = useFeatureFlag('product_card_layout')
  const { variant: searchVariant } = useFeatureFlag('search_algorithm')

  // "control" => grid, "variant_a" => list
  const layout = layoutVariant === 'variant_a' ? 'list' : 'grid'
  // "control" => basic, "variant_a" => fuzzy
  const searchMode = searchVariant === 'variant_a' ? 'fuzzy' : 'basic'

  const handleSearch = useCallback((value: string) => {
    setSearch(value)
    setPage(1)
  }, [])

  const handleCategory = useCallback((cat: string) => {
    setCategory(cat)
    setPage(1)
  }, [])

  const { products, total, totalPages, loading } = useProducts({
    locale,
    category: category || undefined,
    search: search || undefined,
    page,
    searchMode: search ? searchMode : undefined,
  })

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">{t('title')}</h1>
        <p className="text-slate-500 text-sm mt-1">{t('tagline')}</p>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-5">
        <SearchBar onSearch={handleSearch} />
        {!loading && (
          <span className="text-sm text-slate-400 whitespace-nowrap">
            {total} {total === 1 ? 'product' : 'products'}
          </span>
        )}
      </div>

      <div className="mb-6">
        <CategoryFilter selected={category} onChange={handleCategory} />
      </div>

      <ProductGrid products={products} layout={layout} loading={loading} />

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </main>
  )
}
