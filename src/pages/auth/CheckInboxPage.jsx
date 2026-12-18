import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from '@phosphor-icons/react'

import { useAuthFlow } from '../../context/useAuthFlow'
import { AuthLayout } from '../../components/ui/AuthLayout'
import { EmailChip } from '../../components/ui/EmailChip'
import { Button } from '../../components/ui/Button'

/**
 * 3b-recovery-2 — Check Your Inbox — ACC-006
 * UI confirmation screen after requesting a password reset link.
 */
export function CheckInboxPage() {
  const navigate = useNavigate()
  const { flowData } = useAuthFlow()
  const [resent, setResent] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const handleResend = () => {
    if (timerRef.current) clearTimeout(timerRef.current)
    setResent(true)
    timerRef.current = setTimeout(() => setResent(false), 3000)
  }

  return (
    <AuthLayout variant="frosted">
      <div className="flex flex-col items-start gap-[24px] p-6 sm:p-[48px]">
        <button
          type="button"
          onClick={() => navigate('/forgot-password')}
          aria-label="Back to reset password"
          className="cursor-pointer text-[var(--text-primary)] transition hover:opacity-70"
        >
          <ArrowLeft size={16} />
        </button>

        <EmailChip email={flowData.email} onEdit={() => navigate('/')} />

        <div className="flex w-full flex-col gap-[4px]">
          <h1 className="text-[18px] font-medium leading-[28px] text-[var(--text-primary)]">
            Check your inbox
          </h1>
          <p className="text-[16px] font-normal leading-[24px] text-[var(--text-secondary)]">
            We&apos;ve sent a password reset link to {flowData.email}.
          </p>
        </div>

        <Button
          type="button"
          variant="dark"
          onClick={() => navigate('/login')}
        >
          Back to Log In
        </Button>

        <p className="w-full text-center font-inter text-[13px] font-normal text-[var(--text-tertiary)]">
          Didn&apos;t get it?{' '}
          <button
            type="button"
            onClick={handleResend}
            className="cursor-pointer font-medium text-[var(--text-primary)] underline transition hover:opacity-75"
          >
            {resent ? 'Link sent!' : 'Resend link'}
          </button>
        </p>
      </div>
    </AuthLayout>
  )
}
