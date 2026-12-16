import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

import { AuthFlowProvider } from './context/AuthFlowContext'
import { AuthEntryPage } from './pages/auth/AuthEntryPage'
import { LoginPasswordPage } from './pages/auth/LoginPasswordPage'
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage'
import { CheckInboxPage } from './pages/auth/CheckInboxPage'
import { CreatePasswordPage } from './pages/auth/CreatePasswordPage'
import { OtpVerificationPage } from './pages/auth/OtpVerificationPage'
import { ProfileCompletionPage } from './pages/auth/ProfileCompletionPage'
import { OnboardingCompletePage } from './pages/auth/OnboardingCompletePage'

/**
 * Root application router for Section 01 — Creator Registration & Login.
 * Wraps all auth/onboarding routes inside AuthFlowProvider for cross-screen display data.
 */
function App() {
  return (
    <BrowserRouter>
      <AuthFlowProvider>
        <Routes>
          {/* 3a — Sign In or Sign Up (Email & Mobile Number modes) */}
          <Route path="/" element={<AuthEntryPage />} />

          {/* 3b — Existing Account Password & Recovery Flow */}
          <Route path="/login" element={<LoginPasswordPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/check-inbox" element={<CheckInboxPage />} />

          {/* 3c — New Account Password Creation */}
          <Route path="/signup" element={<CreatePasswordPage />} />

          {/* 3e — Phone OTP Verification */}
          <Route path="/otp" element={<OtpVerificationPage />} />

          {/* 3f — Profile Completion + UI-only Crop Photo Modal */}
          <Route path="/profile" element={<ProfileCompletionPage />} />

          {/* UI-only Completion Summary */}
          <Route path="/complete" element={<OnboardingCompletePage />} />

          {/* Fallback route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthFlowProvider>
    </BrowserRouter>
  )
}

export default App
