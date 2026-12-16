import { createContext, useContext } from 'react'

export const AuthFlowContext = createContext(null)

/** Hook to access and update cross-route auth flow state (UI-only). */
export function useAuthFlow() {
  const ctx = useContext(AuthFlowContext)
  if (!ctx) {
    throw new Error('useAuthFlow must be used inside an AuthFlowProvider')
  }
  return ctx
}
