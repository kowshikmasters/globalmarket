import { useTranslation } from 'react-i18next'

export function LocaleSwitcher() {
  const { i18n } = useTranslation()
  const current = i18n.language.startsWith('es') ? 'es' : 'en'

  function toggle() {
    i18n.changeLanguage(current === 'en' ? 'es' : 'en')
  }

  return (
    <button
      onClick={toggle}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-colors"
      aria-label="Switch language"
    >
      <span className="text-base leading-none">{current === 'en' ? '🇺🇸' : '🇪🇸'}</span>
      <span>{current === 'en' ? 'EN' : 'ES'}</span>
      <svg className="w-3 h-3 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
      </svg>
    </button>
  )
}
