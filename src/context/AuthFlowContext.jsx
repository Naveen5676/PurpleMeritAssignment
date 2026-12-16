import { useRef, useState } from 'react'
import { AuthFlowContext } from './useAuthFlow'

/**
 * Lightweight UI-only provider holding cross-route display state across steps
 * (such as the email shown in EmailChip, phone shown on OTP, toast feedback, and final profile summary).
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
  websiteLook: {
    accentColor: 'purple',
    fontFamily: 'Geist',
  },
}

export function AuthFlowProvider({ children }) {
  const [flowData, setFlowData] = useState(initialFlowState)
  const [authToast, setAuthToast] = useState(null)
  const toastTimerRef = useRef(null)

  const updateFlowData = (patch) => {
    setFlowData((prev) => ({ ...prev, ...patch }))
  }

  const showAuthToast = (message) => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current)
    }
    setAuthToast({ message })
    toastTimerRef.current = setTimeout(() => {
      setAuthToast(null)
    }, 3500)
  }

  const dismissAuthToast = () => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current)
    }
    setAuthToast(null)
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
    <AuthFlowContext.Provider
      value={{
        flowData,
        updateFlowData,
        resetFlowData,
        authToast,
        showAuthToast,
        dismissAuthToast,
      }}
    >
      {children}
    </AuthFlowContext.Provider>
  )
}
