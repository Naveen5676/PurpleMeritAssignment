import { useNavigate } from 'react-router-dom'
import { CheckCircle } from '@phosphor-icons/react'

import { useAuthFlow } from '../../context/useAuthFlow'
import { AuthLayout } from '../../components/ui/AuthLayout'
import { Button } from '../../components/ui/Button'

/**
 * UI-only completion summary screen shown after Login (3b) or Profile Completion (3f).
 * Displays the form data and local Blob avatar URL collected across steps.
 */
export function OnboardingCompletePage() {
  const navigate = useNavigate()
  const { flowData, resetFlowData } = useAuthFlow()

  const handleRestart = () => {
    resetFlowData()
    navigate('/')
  }

  return (
    <AuthLayout variant="frosted" cardSize="profile">
      <div className="flex flex-col items-center gap-[20px] px-6 py-10 text-center sm:px-[40px] sm:py-[48px]">
        {flowData.profile.avatarUrl ? (
          <img
            src={flowData.profile.avatarUrl}
            alt="Uploaded profile avatar"
            className="size-[72px] rounded-full border border-[var(--border-default)] object-cover"
          />
        ) : (
          <CheckCircle size={48} weight="fill" className="text-[#592eff]" />
        )}

        <div className="flex flex-col gap-[6px]">
          <h1 className="text-[22px] font-semibold text-[var(--text-primary)]">
            {flowData.profile.username
              ? 'Profile completed'
              : flowData.accountType === 'existing'
                ? 'Signed in successfully'
                : 'Account ready'}
          </h1>
          <p className="text-[14px] text-[var(--text-secondary)]">
            UI-only flow finished with form values validated via Zod &amp; React Hook Form.
          </p>
        </div>

        <div className="w-full rounded-[12px] border border-[var(--border-default)] bg-[var(--surface-base)] p-4 text-left text-[13px] text-[var(--text-primary)]">
          <div className="flex justify-between gap-2 py-1">
            <span className="text-[var(--text-secondary)]">Method</span>
            <span className="font-medium capitalize">{flowData.authMethod}</span>
          </div>
          <div className="flex justify-between gap-2 py-1">
            <span className="text-[var(--text-secondary)]">Contact</span>
            <span className="truncate font-medium">
              {flowData.authMethod === 'phone' ? flowData.phone : flowData.email}
            </span>
          </div>
          {flowData.profile.username && (
            <>
              <div className="flex justify-between gap-2 py-1">
                <span className="text-[var(--text-secondary)]">Name</span>
                <span className="font-medium">
                  {flowData.profile.firstName} {flowData.profile.lastName}
                </span>
              </div>
              <div className="flex justify-between gap-2 py-1">
                <span className="text-[var(--text-secondary)]">Creator URL</span>
                <span className="font-medium text-[#592eff]">
                  creators.app/{flowData.profile.username}
                </span>
              </div>
              {flowData.profile.avatarName && (
                <div className="flex justify-between gap-2 py-1">
                  <span className="text-[var(--text-secondary)]">Photo (Blob)</span>
                  <span className="truncate font-medium">
                    {flowData.profile.avatarName}
                  </span>
                </div>
              )}
            </>
          )}
        </div>

        <div className="flex w-full flex-col gap-2">
          <Button
            type="button"
            variant="brand"
            onClick={() => navigate('/bookings/intro')}
          >
            Open Bookings Flow (Section 02)
          </Button>
          <Button
            type="button"
            variant="dark"
            onClick={() => navigate('/profile')}
          >
            {flowData.profile.username ? 'Edit Profile (3f)' : 'Complete Profile (3f)'}
          </Button>
          <button
            type="button"
            onClick={handleRestart}
            className="cursor-pointer py-2 text-[13px] font-medium text-[var(--text-secondary)] underline transition hover:text-[var(--text-primary)]"
          >
            Restart Auth Flow
          </button>
        </div>
      </div>
    </AuthLayout>
  )
}
