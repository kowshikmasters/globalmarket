import axios from 'axios'
import i18next from 'i18next'

const apiClient = axios.create({
  baseURL: '/api',
})

apiClient.interceptors.request.use((config) => {
  const lang = i18next.language ?? 'en'
  const locale = lang.startsWith('es') ? 'es' : 'en'
  config.params = { locale, ...config.params }
  return config
})

export default apiClient
