import { NavLink } from 'react-router-dom'
import authBackdrop from '../../assets/auth-backdrop.png'

const ROUTE_LINKS = [
  { to: '/', label: '3a Entry' },
  { to: '/login', label: '3b Login' },
  { to: '/forgot-password', label: '3b Reset' },
  { to: '/signup', label: '3c Signup' },
  { to: '/otp', label: '3e OTP' },
  { to: '/profile', label: '3f Profile' },
]

/**
 * Shared layout shell for all Creator Registration & Login screens (3a–3f).
 * Renders the blurred Figma canvas backdrop, frosted scrim, centered card,
 * and a subtle route bar below the card for jumping directly between UI screens.
 */
export function AuthLayout({
  children,
  variant = 'frosted',
  cardSize = 'auth',
}) {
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
          className="size-full object-cover"
        />
        <div className={`absolute inset-0 ${overlayClass}`} />
      </div>

      {/* Centered card viewport */}
      <main className="relative z-10 flex min-h-screen w-full flex-col items-center justify-center gap-4 px-4 py-8 sm:px-6">
        <div
          className={`border border-[var(--border-default)] bg-[var(--surface-raised)] overflow-hidden ${cardClass}`}
        >
          {children}
        </div>

        {/* Subtle UI preview navigation bar so every screen/route is 1 click away */}
        <nav
          aria-label="Screen routes"
          className="flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-[var(--border-default)] bg-white/85 px-3 py-1.5 backdrop-blur-sm"
        >
          {ROUTE_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-full px-2.5 py-1 font-inter text-[11px] font-medium transition ${
                  isActive
                    ? 'bg-[var(--action-primary-dark)] text-white'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--surface-base)] hover:text-[var(--text-primary)]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </main>
    </div>
  )
}
