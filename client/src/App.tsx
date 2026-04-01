import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { LocaleSwitcher } from './components/LocaleSwitcher'
import { HomePage } from './pages/HomePage'
import { ProductDetailPage } from './pages/ProductDetailPage'
import { SessionProvider } from './context/SessionContext'
import { ErrorBoundary } from './components/ErrorBoundary'

function App() {
  const { t, i18n } = useTranslation()
  const locale = i18n.language.startsWith('es') ? 'es' : 'en'

  return (
    <ErrorBoundary>
    <SessionProvider>
    <BrowserRouter>
      <header className="sticky top-0 z-10 bg-white border-b border-slate-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <span className="font-bold text-slate-900 text-lg tracking-tight">{t('title')}</span>
          <LocaleSwitcher />
        </div>
      </header>

      <Routes>
        <Route path="/" element={<HomePage locale={locale} />} />
        <Route path="/products" element={<HomePage locale={locale} />} />
        <Route path="/products/:id" element={<ProductDetailPage locale={locale} />} />
      </Routes>
    </BrowserRouter>
    </SessionProvider>
    </ErrorBoundary>
  )
}

export default App
