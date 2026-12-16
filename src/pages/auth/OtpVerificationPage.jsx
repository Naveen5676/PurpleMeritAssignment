import { useEffect, useState } from 'react'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from '@phosphor-icons/react'

import { useAuthFlow } from '../../context/useAuthFlow'
import { otpSchema } from '../../schemas/authSchemas'
import { AuthLayout } from '../../components/ui/AuthLayout'
import { OtpInput } from '../../components/ui/OtpInput'
import { Button } from '../../components/ui/Button'

/**
 * 3e — OTP Verification — ACC-004
 * Uses react-hook-form Controller + zodResolver for the 6-digit OTP boxes.
 * Valid submission routes to Profile Completion (3f).
 */
export function OtpVerificationPage() {
  const navigate = useNavigate()
  const { flowData } = useAuthFlow()

  // UI-only countdown timer for the "Resend in 00:30" label
  const [secondsLeft, setSecondsLeft] = useState(30)

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(otpSchema),
    defaultValues: { otp: '' },
    mode: 'onSubmit',
  })

  const otpValue = useWatch({ control, name: 'otp' })

  useEffect(() => {
    if (secondsLeft <= 0) return undefined
    const timer = setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1))
    }, 1000)
    return () => clearInterval(timer)
  }, [secondsLeft])

  const formattedTime = `00:${String(secondsLeft).padStart(2, '0')}`

  const onSubmit = () => {
    navigate('/profile')
  }

  return (
    <AuthLayout variant="frosted">
      <div className="flex flex-col items-start gap-[24px] p-6 sm:p-[48px]">
        {/* Back Row (1:1631) */}
        <button
          type="button"
          onClick={() => navigate('/')}
          aria-label="Back to mobile entry"
          className="cursor-pointer text-[var(--text-primary)] transition hover:opacity-70"
        >
          <ArrowLeft size={16} />
        </button>

        {/* Heading Group (1:1633) */}
        <div className="flex w-full flex-col gap-[4px]">
          <h1 className="text-[18px] font-medium leading-[28px] text-[var(--text-primary)]">
            Enter verification code
          </h1>
          <p className="text-[16px] font-normal leading-[24px] text-[var(--text-secondary)]">
            We sent a 6-digit code to {flowData.phone}.
          </p>
        </div>

        {/* 6-digit OTP Form (1:1636) */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="flex w-full flex-col gap-[24px]"
        >
          <Controller
            name="otp"
            control={control}
            render={({ field }) => (
              <OtpInput
                value={field.value}
                onChange={field.onChange}
                error={errors.otp?.message}
              />
            )}
          />

          {/* Resend Wrap (1:1643) */}
          <div className="flex w-full items-center justify-center gap-[4px] text-[12px] leading-[16px]">
            <span className="text-[var(--text-secondary)]">
              Didn&apos;t get a code?
            </span>
            {secondsLeft > 0 ? (
              <span className="text-[var(--text-primary)]">
                Resend in {formattedTime}
              </span>
            ) : (
              <button
                type="button"
                onClick={() => setSecondsLeft(30)}
                className="cursor-pointer font-semibold text-[var(--text-primary)] underline"
              >
                Resend code
              </button>
            )}
          </div>

          <Button
            type="submit"
            variant="dark"
            disabled={!otpValue || otpValue.length < 6}
          >
            Verify
          </Button>

          <p className="text-center font-inter text-[12px] text-[var(--text-tertiary)]">
            UI preview — enter any 6 random digits to continue.
          </p>
        </form>
      </div>
    </AuthLayout>
  )
}
