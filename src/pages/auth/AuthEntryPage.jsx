import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'
import { DeviceMobile, Envelope } from '@phosphor-icons/react'

import brandMark from '../../assets/brand-mark.png'
import googleIcon from '../../assets/google-icon.svg'
import appleIcon from '../../assets/apple-icon.svg'
import { useAuthFlow } from '../../context/useAuthFlow'
import { emailEntrySchema, phoneEntrySchema } from '../../schemas/authSchemas'
import { AuthLayout } from '../../components/ui/AuthLayout'
import { TextField } from '../../components/ui/TextField'
import { Button } from '../../components/ui/Button'

/**
 * 3a — Sign In or Sign Up (Creator) — ACC-001 / ACC-001a
 * Supports toggling between Email and Mobile Number modes.
 * Form inputs are managed strictly by react-hook-form + zodResolver (UI-only, no API calls).
 */
export function AuthEntryPage() {
  const navigate = useNavigate()
  const { flowData, updateFlowData } = useAuthFlow()

  // Controls which entry mode UI is displayed ('email' | 'phone')
  const [mode, setMode] = useState(flowData.authMethod || 'email')

  // Separate RHF instances per mode so each keeps its own Zod schema and validation state
  const emailForm = useForm({
    resolver: zodResolver(emailEntrySchema),
    defaultValues: {
      email: flowData.email === 'aanya@example.com' ? '' : flowData.email,
    },
    mode: 'onTouched',
  })

  const phoneForm = useForm({
    resolver: zodResolver(phoneEntrySchema),
    defaultValues: {
      phone: '',
    },
    mode: 'onTouched',
  })

  const watchedEmail = useWatch({ control: emailForm.control, name: 'email' })
  const watchedPhone = useWatch({ control: phoneForm.control, name: 'phone' })

  const handleToggleMode = () => {
    const nextMode = mode === 'email' ? 'phone' : 'email'
    setMode(nextMode)
    updateFlowData({ authMethod: nextMode })
  }

  /**
   * UI-only routing on email submit:
   * - "aanya@example.com" simulates an existing account -> 3b (/login)
   * - Any other valid email simulates a new creator -> 3c (/signup)
   */
  const onEmailSubmit = (values) => {
    const normalizedEmail = values.email.trim()
    const isExistingDemo =
      normalizedEmail.toLowerCase() === 'aanya@example.com'

    updateFlowData({
      authMethod: 'email',
      email: normalizedEmail,
      accountType: isExistingDemo ? 'existing' : 'new',
    })

    navigate(isExistingDemo ? '/login' : '/signup')
  }

  /** UI-only routing on phone submit -> 3e OTP Verification (/otp) */
  const onPhoneSubmit = (values) => {
    updateFlowData({
      authMethod: 'phone',
      phone: values.phone.trim(),
      accountType: 'new',
    })

    navigate('/otp')
  }

  /** Simulated OAuth button click -> jumps straight to Profile Completion (3f) */
  const handleSocialAuth = (provider) => {
    updateFlowData({
      authMethod: 'email',
      email: `${provider.toLowerCase()}.creator@example.com`,
      accountType: 'new',
    })
    navigate('/profile')
  }

  return (
    <AuthLayout variant="entry">
      {/* Section A: Brand mark, heading, and Email / Phone form */}
      <div className="flex flex-col items-center gap-[24px] px-6 pb-[32px] pt-10 sm:px-[48px] sm:pt-[48px]">
        <img
          src={brandMark}
          alt="Creators.app"
          className="size-[72px] shrink-0 rounded-[36px] object-cover"
        />

        <div className="flex w-full flex-col gap-[4px] text-center">
          <h1 className="text-[20px] font-semibold leading-[28px] text-[var(--text-primary)]">
            Welcome to Creators.app
          </h1>
          <p className="text-[16px] font-normal leading-[24px] text-[var(--text-secondary)]">
            Please sign in or sign up below.
          </p>
        </div>

        {mode === 'email' ? (
          <form
            onSubmit={emailForm.handleSubmit(onEmailSubmit)}
            noValidate
            className="flex w-full flex-col gap-[24px]"
          >
            <TextField
              id="auth-email"
              type="email"
              label="Email"
              placeholder="you@email.com"
              autoComplete="email"
              error={emailForm.formState.errors.email?.message}
              topRight={
                <button
                  type="button"
                  onClick={handleToggleMode}
                  className="flex cursor-pointer items-center gap-[6px] text-[16px] font-semibold leading-[24px] text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
                >
                  <DeviceMobile size={16} />
                  <span>Use Mobile Number</span>
                </button>
              }
              {...emailForm.register('email')}
            />

            <Button
              type="submit"
              variant="dark"
              disabled={!watchedEmail?.trim()}
            >
              Continue with Email
            </Button>
          </form>
        ) : (
          <form
            onSubmit={phoneForm.handleSubmit(onPhoneSubmit)}
            noValidate
            className="flex w-full flex-col gap-[24px]"
          >
            <TextField
              id="auth-phone"
              type="tel"
              label="Mobile number"
              placeholder="+91 00000 00000"
              autoComplete="tel"
              error={phoneForm.formState.errors.phone?.message}
              topRight={
                <button
                  type="button"
                  onClick={handleToggleMode}
                  className="flex cursor-pointer items-center gap-[6px] text-[16px] font-semibold leading-[24px] text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
                >
                  <Envelope size={16} />
                  <span>Use Email</span>
                </button>
              }
              {...phoneForm.register('phone')}
            />

            <Button
              type="submit"
              variant="dark"
              disabled={!watchedPhone?.trim()}
            >
              Send Code
            </Button>
          </form>
        )}
      </div>

      {/* Horizontal subtle divider matching Figma 1:1542 / 1:1662 */}
      <div className="h-px w-full bg-[var(--border-subtle)]" />

      {/* Section B: Social login options (shown in Email mode per Figma 3a) */}
      {mode === 'email' && (
        <div className="flex flex-col gap-[12px] px-6 pb-10 pt-[32px] sm:px-[48px] sm:pb-[48px]">
          <Button variant="social" onClick={() => handleSocialAuth('Google')}>
            <img
              src={googleIcon}
              alt=""
              className="size-[20px] shrink-0 object-contain"
            />
            <span>Sign in with Google</span>
          </Button>

          <Button variant="social" onClick={() => handleSocialAuth('Apple')}>
            <img
              src={appleIcon}
              alt=""
              className="size-[20px] shrink-0 object-contain"
            />
            <span>Sign in with Apple</span>
          </Button>

          {/* UI-only helper hint so reviewers can jump straight to Existing (3b) or New (3c) */}
          <p className="pt-2 text-center font-inter text-[12px] text-[var(--text-tertiary)]">
            UI Demo: enter <span className="font-medium text-[var(--text-secondary)]">aanya@example.com</span> for Existing User (3b), or any other email for New User (3c).
          </p>
        </div>
      )}
    </AuthLayout>
  )
}
