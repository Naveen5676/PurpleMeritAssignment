import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from '@phosphor-icons/react'

import { useAuthFlow } from '../../context/useAuthFlow'
import { createPasswordSchema } from '../../schemas/authSchemas'
import { AuthLayout } from '../../components/ui/AuthLayout'
import { EmailChip } from '../../components/ui/EmailChip'
import { TextField } from '../../components/ui/TextField'
import { Button } from '../../components/ui/Button'

/**
 * 3c — Continue with Email (New Account) — ACC-001
 * Validates new password strength via Zod (8+ chars, letter, number, symbol).
 * On submit, routes directly to Profile Completion (3f).
 */
export function CreatePasswordPage() {
  const navigate = useNavigate()
  const { flowData, updateFlowData } = useAuthFlow()

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(createPasswordSchema),
    defaultValues: { password: '' },
    mode: 'onTouched',
  })

  const passwordValue = useWatch({ control, name: 'password' })

  const onSubmit = () => {
    updateFlowData({ accountType: 'new' })
    navigate('/profile')
  }

  return (
    <AuthLayout variant="frosted">
      <div className="flex flex-col items-start gap-[24px] p-6 sm:p-[48px]">
        {/* Back Row (1:1570) */}
        <button
          type="button"
          onClick={() => navigate('/')}
          aria-label="Back to sign up"
          className="cursor-pointer text-[var(--text-primary)] transition hover:opacity-70"
        >
          <ArrowLeft size={16} />
        </button>

        {/* Email Chip (1:1572) */}
        <EmailChip email={flowData.email} onEdit={() => navigate('/')} />

        {/* Heading Group (1:1575) */}
        <div className="flex w-full flex-col gap-[4px]">
          <h1 className="text-[18px] font-medium leading-[28px] text-[var(--text-primary)]">
            Create a password
          </h1>
          <p className="text-[16px] font-normal leading-[24px] text-[var(--text-secondary)]">
            You&apos;re creating a new Creators.app account.
          </p>
        </div>

        {/* Password Field + strength helper text (1:1578) */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="flex w-full flex-col gap-[24px]"
        >
          <TextField
            id="signup-password"
            placeholder="Create a password"
            autoComplete="new-password"
            showPasswordToggle
            helperText="Use 8+ characters with a mix of letters, numbers & symbols."
            error={errors.password?.message}
            {...register('password')}
          />

          <Button
            type="submit"
            variant="dark"
            disabled={!passwordValue}
          >
            Create Account
          </Button>

          <p className="text-center font-inter text-[12px] text-[var(--text-tertiary)]">
            UI preview — enter any password matching the rules above to continue.
          </p>
        </form>
      </div>
    </AuthLayout>
  )
}
