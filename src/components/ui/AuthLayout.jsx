import { Info, X } from '@phosphor-icons/react'
import authBackdrop from '../../assets/auth-backdrop.png'
import { useAuthFlow } from '../../context/useAuthFlow'

/**
 * Shared layout shell for all Creator Registration & Login screens (3a–3f).
 * Renders the blurred Figma canvas backdrop, frosted scrim, centered card,
 * and a bottom toast banner when triggered (e.g., Google/Apple sign-in UI feedback).
 */
export function AuthLayout({
  children,
  variant = 'frosted',
  cardSize = 'auth',
}) {
  const { authToast, dismissAuthToast } = useAuthFlow()

  // Figma uses lighter blur (2px, 80% white) on 3a and heavier blur (9.3px, 50% white) on 3b-3f
  const overlayClass =
    variant === 'entry'
      ? 'backdrop-blur-[2px] bg-white/80'
      : 'backdrop-blur-[9.3px] bg-white/50'

  // 3a-3e cards are 560px wide (24px radius); 3f profile card is 440px wide (16px radius)
  const cardClass =
    cardSize === 'profile'
      ? 'w-full max-w-[440px] rounded-[16px] shadow-[0px_4px_16px_0px_#0000000f]'
      : 'w-full max-w-[560px] rounded-[24px] shadow-[0px_4px_12px_0px_#00000014]'

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-white">
      {/* Blurred creator-page background image matching the Figma backdrop */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0">
        <img
          src={authBackdrop}
          alt=""
          decoding="async"
          className="size-full object-cover"
        />
        <div className={`absolute inset-0 ${overlayClass}`} />
      </div>

      {/* Centered card viewport */}
      <main className="relative z-10 flex min-h-screen w-full flex-col items-center justify-center px-4 py-8 sm:px-6">
        <div
          className={`border border-[var(--border-default)] bg-[var(--surface-raised)] overflow-hidden ${cardClass}`}
        >
          {children}
        </div>
      </main>

      {/* UI-only Toast Notification (e.g., Google / Apple sign-in click feedback) */}
      {authToast && (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-[12px] bg-[var(--action-primary-dark)] px-4 py-2.5 text-[13px] font-medium text-white shadow-[0px_8px_24px_0px_#00000029]"
        >
          <Info size={16} weight="fill" className="shrink-0 text-amber-400" />
          <span className="whitespace-nowrap">{authToast.message}</span>
          <button
            type="button"
            onClick={dismissAuthToast}
            aria-label="Dismiss notification"
            className="ml-1 cursor-pointer text-white/60 transition hover:text-white"
          >
            <X size={14} />
          </button>
        </div>
      )}
    </div>
  )
}
