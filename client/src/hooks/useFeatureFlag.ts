import { useState, useEffect } from 'react'
import apiClient from '../api/client'
import { useSessionId } from '../context/SessionContext'

interface FeatureFlagResult {
  variant: string
  loading: boolean
}

export function useFeatureFlag(flagKey: string): FeatureFlagResult {
  const sessionId = useSessionId()
  const [variant, setVariant] = useState('control')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!sessionId) return

    apiClient
      .get<{ variant: string }>(`/flags/${flagKey}`, {
        params: { session_id: sessionId },
      })
      .then((res) => setVariant(res.data.variant))
      .catch(() => setVariant('control'))
      .finally(() => setLoading(false))
  }, [flagKey, sessionId])

  return { variant, loading }
}
