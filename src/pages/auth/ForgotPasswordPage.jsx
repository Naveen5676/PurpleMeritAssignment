import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from '@phosphor-icons/react'

import { useAuthFlow } from '../../context/useAuthFlow'
import { AuthLayout } from '../../components/ui/AuthLayout'
import { EmailChip } from '../../components/ui/EmailChip'
import { Button } from '../../components/ui/Button'

/**
 * 3b-recovery-1 — Reset Password (Request) — ACC-006
 * Displays the target email chip and routes to Check Your Inbox (3b-recovery-2) on click.
 */
export function ForgotPasswordPage() {
  const navigate = useNavigate()
  const { flowData } = useAuthFlow()

  return (
    <AuthLayout variant="frosted">
      <div className="flex flex-col items-start gap-[24px] p-6 sm:p-[48px]">
        <button
          type="button"
          onClick={() => navigate('/login')}
          aria-label="Back to password login"
          className="cursor-pointer text-[var(--text-primary)] transition hover:opacity-70"
        >
          <ArrowLeft size={16} />
        </button>

        <EmailChip email={flowData.email} onEdit={() => navigate('/')} />

        <div className="flex w-full flex-col gap-[4px]">
          <h1 className="text-[18px] font-medium leading-[28px] text-[var(--text-primary)]">
            Reset your password
          </h1>
          <p className="text-[16px] font-normal leading-[24px] text-[var(--text-secondary)]">
            We&apos;ll send a reset link to the email above.
          </p>
        </div>

        <Button
          type="button"
          variant="dark"
          onClick={() => navigate('/check-inbox')}
        >
          Send Reset Link
        </Button>
      </div>
    </AuthLayout>
  )
}
