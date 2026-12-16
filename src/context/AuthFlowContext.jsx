import { useState } from 'react'
import { AuthFlowContext } from './useAuthFlow'

/**
 * Lightweight UI-only provider holding cross-route display state across steps
 * (such as the email shown in EmailChip, phone shown on OTP, and final profile summary).
 * Individual form field values remain managed by react-hook-form on each screen.
 */
const initialFlowState = {
  authMethod: 'email', // 'email' | 'phone'
  email: 'aanya@example.com',
  phone: '+91 98765 43210',
  accountType: 'new', // 'existing' | 'new'
  profile: {
    avatarUrl: '', // Local blob: URL created via URL.createObjectURL(file)
    avatarName: '',
    firstName: '',
    lastName: '',
    username: '',
  },
}

export function AuthFlowProvider({ children }) {
  const [flowData, setFlowData] = useState(initialFlowState)

  const updateFlowData = (patch) => {
    setFlowData((prev) => ({ ...prev, ...patch }))
  }

  const resetFlowData = () => {
    setFlowData((prev) => {
      // Clean up any local Blob URL when resetting the UI flow
      if (prev.profile?.avatarUrl?.startsWith('blob:')) {
        URL.revokeObjectURL(prev.profile.avatarUrl)
      }
      return initialFlowState
    })
  }

  return (
    <AuthFlowContext.Provider value={{ flowData, updateFlowData, resetFlowData }}>
      {children}
    </AuthFlowContext.Provider>
  )
}
