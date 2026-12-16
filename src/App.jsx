import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

import { AuthFlowProvider } from './context/AuthFlowContext'
import { BookingsProvider } from './context/BookingsContext'
import { AuthEntryPage } from './pages/auth/AuthEntryPage'
import { LoginPasswordPage } from './pages/auth/LoginPasswordPage'
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage'
import { CheckInboxPage } from './pages/auth/CheckInboxPage'
import { CreatePasswordPage } from './pages/auth/CreatePasswordPage'
import { OtpVerificationPage } from './pages/auth/OtpVerificationPage'
import { ProfileCompletionPage } from './pages/auth/ProfileCompletionPage'
import { WebsitePreviewPage } from './pages/auth/WebsitePreviewPage'
import { OnboardingCompletePage } from './pages/auth/OnboardingCompletePage'
import { BookingsIntroPage } from './pages/bookings/BookingsIntroPage'
import { CallsLandingPage } from './pages/bookings/CallsLandingPage'
import { AvailabilityPage } from './pages/bookings/AvailabilityPage'

/**
 * Root application router covering:
 * - Section 01: Creator Registration & Login (/, /login, /signup, /otp, /profile, /complete)
 * - Section 02: Bookings (/bookings/intro, /bookings, /bookings/availability)
 */
function App() {
  return (
    <BrowserRouter>
      <AuthFlowProvider>
        <BookingsProvider>
          <Routes>
            {/* Section 01 — Creator Registration & Login */}
            <Route path="/" element={<AuthEntryPage />} />
            <Route path="/login" element={<LoginPasswordPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/check-inbox" element={<CheckInboxPage />} />
            <Route path="/signup" element={<CreatePasswordPage />} />
            <Route path="/otp" element={<OtpVerificationPage />} />
            <Route path="/profile" element={<ProfileCompletionPage />} />
            <Route path="/website-preview" element={<WebsitePreviewPage />} />
            <Route path="/complete" element={<OnboardingCompletePage />} />

            {/* Section 02 — Bookings */}
            <Route path="/bookings/intro" element={<BookingsIntroPage />} />
            <Route path="/bookings" element={<CallsLandingPage />} />
            <Route
              path="/bookings/availability"
              element={<AvailabilityPage />}
            />

            {/* Fallback route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BookingsProvider>
      </AuthFlowProvider>
    </BrowserRouter>
  )
}

export default App
