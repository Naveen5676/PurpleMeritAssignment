import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from '@phosphor-icons/react'

import { useAuthFlow } from '../../context/useAuthFlow'
import { loginPasswordSchema } from '../../schemas/authSchemas'
import { AuthLayout } from '../../components/ui/AuthLayout'
import { EmailChip } from '../../components/ui/EmailChip'
import { TextField } from '../../components/ui/TextField'
import { Button } from '../../components/ui/Button'

/**
 * 3b — Continue with Email (Existing Account) — ACC-001
 * Collects existing account password using react-hook-form + zodResolver.
 * Clicking "Log In" routes to the completed state; "Forgot password?" routes to 3b-recovery-1.
 */
export function LoginPasswordPage() {
  const navigate = useNavigate()
  const { flowData, updateFlowData } = useAuthFlow()

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginPasswordSchema),
    defaultValues: { password: '' },
    mode: 'onTouched',
  })

  const passwordValue = useWatch({ control, name: 'password' })

  const onSubmit = () => {
    updateFlowData({ accountType: 'existing' })
    navigate('/complete')
  }

  return (
    <AuthLayout variant="frosted">
      <div className="flex flex-col items-start gap-[24px] p-6 sm:p-[48px]">
        {/* Back Row (1:1553) */}
        <button
          type="button"
          onClick={() => navigate('/')}
          aria-label="Back to sign in"
          className="cursor-pointer text-[var(--text-primary)] transition hover:opacity-70"
        >
          <ArrowLeft size={16} />
        </button>

        {/* Email Chip (1:1555) */}
        <EmailChip email={flowData.email} onEdit={() => navigate('/')} />

        {/* Heading Group (1:1558) */}
        <div className="flex w-full flex-col gap-[4px]">
          <h1 className="text-[18px] font-medium leading-[28px] text-[var(--text-primary)]">
            Enter your password
          </h1>
          <p className="text-[16px] font-normal leading-[24px] text-[var(--text-secondary)]">
            Welcome back! Enter your password to continue.
          </p>
        </div>

        {/* Password Field + Forgot Password link (1:1561) */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="flex w-full flex-col gap-[24px]"
        >
          <div className="flex w-full flex-col gap-[8px]">
            <TextField
              id="login-password"
              placeholder="Enter your password"
              autoComplete="current-password"
              showPasswordToggle
              error={errors.password?.message}
              {...register('password')}
            />

            <div className="flex w-full justify-end">
              <button
                type="button"
                onClick={() => navigate('/forgot-password')}
                className="cursor-pointer text-[16px] font-semibold leading-[24px] text-[var(--action-primary-dark)] transition hover:opacity-75"
              >
                Forgot password?
              </button>
            </div>
          </div>

          <Button
            type="submit"
            variant="dark"
            disabled={!passwordValue}
          >
            Log In
          </Button>

          <p className="text-center font-inter text-[12px] text-[var(--text-tertiary)]">
            UI preview — enter any password to continue.
          </p>
        </form>
      </div>
    </AuthLayout>
  )
}
