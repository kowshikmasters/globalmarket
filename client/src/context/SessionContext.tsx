import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'

const SessionContext = createContext<string>('')

export function SessionProvider({ children }: { children: ReactNode }) {
  const [sessionId] = useState<string>(() => crypto.randomUUID())

  return (
    <SessionContext.Provider value={sessionId}>
      {children}
    </SessionContext.Provider>
  )
}

export function useSessionId(): string {
  return useContext(SessionContext)
}
