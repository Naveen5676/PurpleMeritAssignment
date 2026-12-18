import { Suspense, lazy } from 'react'
import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom'

import { AuthFlowProvider } from './context/AuthFlowContext'
import { BookingsProvider } from './context/BookingsContext'
import { AuthEntryPage } from './pages/auth/AuthEntryPage'

// Helper for lazy-loading named page exports cleanly
const lazyNamed = (importer, exportName) =>
  lazy(() => importer().then((mod) => ({ default: mod[exportName] })))

// Secondary Section 01 routes (loaded on demand)
const LoginPasswordPage = lazyNamed(
  () => import('./pages/auth/LoginPasswordPage'),
  'LoginPasswordPage',
)
const ForgotPasswordPage = lazyNamed(
  () => import('./pages/auth/ForgotPasswordPage'),
  'ForgotPasswordPage',
)
const CheckInboxPage = lazyNamed(
  () => import('./pages/auth/CheckInboxPage'),
  'CheckInboxPage',
)
const CreatePasswordPage = lazyNamed(
  () => import('./pages/auth/CreatePasswordPage'),
  'CreatePasswordPage',
)
const OtpVerificationPage = lazyNamed(
  () => import('./pages/auth/OtpVerificationPage'),
  'OtpVerificationPage',
)
const ProfileCompletionPage = lazyNamed(
  () => import('./pages/auth/ProfileCompletionPage'),
  'ProfileCompletionPage',
)
const WebsitePreviewPage = lazyNamed(
  () => import('./pages/auth/WebsitePreviewPage'),
  'WebsitePreviewPage',
)
const OnboardingCompletePage = lazyNamed(
  () => import('./pages/auth/OnboardingCompletePage'),
  'OnboardingCompletePage',
)

// Section 02 — Bookings routes (loaded on demand)
const BookingsIntroPage = lazyNamed(
  () => import('./pages/bookings/BookingsIntroPage'),
  'BookingsIntroPage',
)
const CallsLandingPage = lazyNamed(
  () => import('./pages/bookings/CallsLandingPage'),
  'CallsLandingPage',
)
const AvailabilityPage = lazyNamed(
  () => import('./pages/bookings/AvailabilityPage'),
  'AvailabilityPage',
)

/** Lightweight fallback displayed briefly while a lazy route chunk downloads */
function RouteFallback() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-[#fafaf9]">
      <div className="size-7 animate-spin rounded-full border-2 border-[#e2e0e6] border-t-[#18171d]" />
    </div>
  )
}

/** Scopes BookingsProvider strictly to /bookings/* routes so auth pages don't mount Bookings state */
function BookingsScopeLayout() {
  return (
    <BookingsProvider>
      <Outlet />
    </BookingsProvider>
  )
}

/**
 * Root application router covering:
 * - Section 01: Creator Registration & Login (/, /login, /signup, /otp, /profile, /website-preview, /complete)
 * - Section 02: Bookings (/bookings/intro, /bookings, /bookings/availability)
 */
function App() {
  return (
    <BrowserRouter>
      <AuthFlowProvider>
        <Suspense fallback={<RouteFallback />}>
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

            {/* Section 02 — Bookings (scoped provider) */}
            <Route path="/bookings" element={<BookingsScopeLayout />}>
              <Route index element={<CallsLandingPage />} />
              <Route path="intro" element={<BookingsIntroPage />} />
              <Route path="availability" element={<AvailabilityPage />} />
            </Route>

            {/* Fallback route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </AuthFlowProvider>
    </BrowserRouter>
  )
}

export default App
