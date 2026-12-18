import { useEffect, useRef, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import {
  ArrowUpRight,
  BookOpen,
  Calendar,
  CaretDown,
  ChartBar,
  ChatCircleDots,
  Check,
  Globe,
  Handshake,
  House,
  Images,
  Lightning,
  List,
  Wallet,
  X,
} from '@phosphor-icons/react'

import brandMark from '../../assets/brand-mark.png'
import {
  ensurePreviewFontsLoaded,
  getWebsiteTheme,
} from '../../constants/websiteTheme'
import { useAuthFlow } from '../../context/useAuthFlow'
import { useBookings } from '../../context/useBookings'

const NAV_SECTIONS = [
  {
    heading: 'OVERVIEW',
    items: [
      { label: 'Home', icon: House, to: '/bookings/intro' },
      { label: 'Bookings', icon: Calendar, to: '/bookings', activeMatch: '/bookings' },
      { label: 'Messages', icon: ChatCircleDots, to: null },
      { label: 'Analytics', icon: ChartBar, to: null },
    ],
  },
  {
    heading: 'MAIN',
    items: [
      { label: 'Brands & Work', icon: Handshake, badge: '3', to: null },
      { label: 'DM Automation', icon: Lightning, to: null },
      { label: 'Scheduling Posts', icon: Images, to: null },
    ],
  },
  {
    heading: 'MORE',
    items: [
      { label: 'Wallet & Earnings', icon: Wallet, to: null },
      { label: 'Learn & Earn', icon: BookOpen, to: null },
    ],
  },
]

/**
 * Shared Dashboard layout matching Figma Bookings shell (266px Sidebar + Main area).
 * Includes the Floating Booking Link widget and bottom Toast (C32 / C40b).
 * Supports `onNavigateGuard(path)` to intercept navigation when Availability has unsaved changes (C41/C42).
 */
export function DashboardLayout({
  children,
  showFloatingLink = false,
  onNavigateGuard,
}) {
  const navigate = useNavigate()
  const location = useLocation()
  const { flowData } = useAuthFlow()
  const { toast, dismissToast, undoLastAction, showToast } = useBookings()

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [copiedLink, setCopiedLink] = useState(false)
  const copyTimerRef = useRef(null)

  useEffect(() => {
    ensurePreviewFontsLoaded()
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
    }
  }, [])

  const displayName =
    flowData.profile.firstName && flowData.profile.lastName
      ? `${flowData.profile.firstName} ${flowData.profile.lastName}`
      : 'Aanya Kapoor'
  const displayEmail = flowData.email || 'aanya@example.com'
  const handleSlug = flowData.profile.username || 'aanya'
  const { accent, fontCss } = getWebsiteTheme(flowData.websiteLook)

  const handleNavClick = (path) => {
    setMobileMenuOpen(false)
    if (!path) {
      showToast('This section is outside the Bookings flow preview.')
      return
    }
    if (onNavigateGuard) {
      onNavigateGuard(path)
      return
    }
    navigate(path)
  }

  const handleCopyBookingLink = () => {
    navigator.clipboard?.writeText(`https://creator.link/${handleSlug}`).catch(() => {})
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
    setCopiedLink(true)
    copyTimerRef.current = setTimeout(() => setCopiedLink(false), 2000)
  }

  const sidebarContent = (
    <div className="flex h-full w-[266px] flex-col justify-between border-r border-[var(--border-default)] bg-[var(--surface-raised)] px-[21px] py-[25px]">
      <div className="flex flex-col gap-[20px]">
        {/* Brand Row */}
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => handleNavClick('/bookings')}
            className="flex cursor-pointer items-center gap-2"
          >
            <img
              src={brandMark}
              alt="Creators.app"
              className="size-[24px] rounded-full object-cover"
            />
            <span className="text-[16px] font-semibold tracking-tight text-[var(--text-primary)]">
              Creators.app
            </span>
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="cursor-pointer text-[var(--text-secondary)] lg:hidden"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        {/* YOUR WEBSITE pill */}
        <div className="flex flex-col gap-2">
          <span className="text-[11px] font-semibold tracking-wider text-[var(--text-tertiary)]">
            YOUR WEBSITE
          </span>
          <button
            type="button"
            onClick={() => handleNavClick('/')}
            className="flex h-[56px] w-full cursor-pointer items-center justify-between rounded-[12px] border border-[var(--border-default)] bg-[var(--surface-base)] px-3 transition hover:border-[#cfcdd6]"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              {flowData.profile.avatarUrl ? (
                <img
                  src={flowData.profile.avatarUrl}
                  alt={displayName}
                  className="size-[32px] shrink-0 rounded-full object-cover"
                />
              ) : (
                <div className="flex size-[32px] shrink-0 items-center justify-center rounded-full bg-[var(--action-primary-dark)] text-[13px] font-semibold text-white">
                  {displayName[0]}
                </div>
              )}
              <span className="truncate text-[13px] font-medium text-[var(--text-primary)]">
                creators.app/{handleSlug}
              </span>
            </div>
            <CaretDown size={14} className="shrink-0 text-[var(--text-secondary)]" />
          </button>
        </div>

        {/* Navigation Groups */}
        <nav className="flex flex-col gap-[20px]">
          {NAV_SECTIONS.map((section) => (
            <div key={section.heading} className="flex flex-col gap-1">
              <span className="px-2.5 py-1 text-[11px] font-semibold tracking-wider text-[var(--text-tertiary)]">
                {section.heading}
              </span>
              {section.items.map((item) => {
                const Icon = item.icon
                const isActive =
                  item.to === '/bookings/intro'
                    ? location.pathname === '/bookings/intro'
                    : item.activeMatch
                      ? location.pathname === '/bookings' ||
                        location.pathname === '/bookings/availability'
                      : false

                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleNavClick(item.to)}
                    className={`flex h-[42px] w-full cursor-pointer items-center justify-between rounded-[10px] px-2.5 text-[14px] transition ${
                      isActive
                        ? 'font-semibold'
                        : 'font-medium text-[var(--text-secondary)] hover:bg-[var(--action-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                    style={
                      isActive
                        ? {
                            backgroundColor: 'var(--booking-accent-soft)',
                            color: 'var(--booking-accent)',
                          }
                        : undefined
                    }
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon
                        size={16}
                        weight={isActive ? 'fill' : 'regular'}
                      />
                      <span>{item.label}</span>
                    </span>
                    {item.badge && (
                      <span
                        style={{ backgroundColor: 'var(--booking-accent)' }}
                        className="flex size-[18px] items-center justify-center rounded-full text-[11px] font-semibold text-white"
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          ))}
        </nav>
      </div>

      {/* Bottom Account Block + Quick switch back to Auth flow */}
      <div className="flex flex-col gap-2 pt-4">
        <button
          type="button"
          onClick={() => handleNavClick('/')}
          className="flex w-full cursor-pointer items-center justify-between rounded-[12px] border border-[var(--border-subtle)] px-2.5 py-2.5 text-left transition hover:bg-[var(--action-secondary)]"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            {flowData.profile.avatarUrl ? (
              <img
                src={flowData.profile.avatarUrl}
                alt={displayName}
                className="size-[32px] shrink-0 rounded-full object-cover"
              />
            ) : (
              <div className="flex size-[32px] shrink-0 items-center justify-center rounded-full bg-[#e5e5e8] text-[13px] font-semibold text-[var(--text-primary)]">
                {displayName[0]}
              </div>
            )}
            <div className="min-w-0">
              <p className="truncate text-[13px] font-semibold text-[var(--text-primary)]">
                {displayName}
              </p>
              <p className="truncate text-[11px] text-[var(--text-tertiary)]">
                {displayEmail}
              </p>
            </div>
          </div>
          <CaretDown size={14} className="shrink-0 text-[var(--text-secondary)]" />
        </button>
      </div>
    </div>
  )

  return (
    <div
      style={{
        fontFamily: fontCss,
        '--booking-accent': accent.hex,
        '--booking-accent-hover': accent.hoverHex,
        '--booking-accent-soft': accent.softBg,
        '--booking-accent-border': accent.border,
      }}
      className="min-h-screen w-full bg-[#fafaf9] text-[var(--text-primary)]"
    >
      {/* Mobile Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[var(--border-default)] bg-white px-4 py-3 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className="flex cursor-pointer items-center gap-2 text-[var(--text-primary)]"
          aria-label="Open menu"
        >
          <List size={22} />
          <span className="text-[15px] font-semibold">Creators.app</span>
        </button>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleNavClick('/bookings/intro')}
            className="cursor-pointer rounded-lg border border-[var(--border-default)] px-2.5 py-1 text-[12px] font-medium"
          >
            Intro (C0)
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('/bookings/availability')}
            style={{ backgroundColor: 'var(--booking-accent)' }}
            className="cursor-pointer rounded-lg px-2.5 py-1 text-[12px] font-medium text-white transition hover:opacity-90"
          >
            Availability
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/30"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 h-full">{sidebarContent}</div>
        </div>
      )}

      <div className="flex min-h-screen w-full">
        {/* Desktop Sidebar */}
        <aside className="sticky top-0 hidden h-screen shrink-0 lg:block">
          {sidebarContent}
        </aside>

        {/* Main Content Area */}
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-8 lg:px-[40px] lg:py-[32px]">
          <div className="mx-auto max-w-[1100px] pb-20">{children}</div>
        </main>
      </div>

      {/* Floating Booking Link Bar (shown on C5, C23, C25, C26, C27) */}
      {showFloatingLink && (
        <div className="fixed bottom-5 right-5 z-20 hidden items-center gap-3 rounded-[14px] border border-[var(--border-default)] bg-white px-4 py-2.5 shadow-[0px_8px_24px_0px_#00000014] md:flex">
          <Globe size={16} className="shrink-0 text-[var(--text-secondary)]" />
          <div className="pr-1">
            <p className="text-[11px] leading-tight text-[var(--text-tertiary)]">
              Your booking page
            </p>
            <p className="text-[13px] font-semibold text-[var(--text-primary)]">
              creator.link/{handleSlug}
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopyBookingLink}
            className="cursor-pointer rounded-[8px] border border-[var(--border-default)] bg-white px-3 py-1.5 text-[13px] font-medium text-[var(--text-primary)] transition hover:bg-[var(--surface-base)]"
          >
            {copiedLink ? 'Copied' : 'Copy'}
          </button>
          <button
            type="button"
            onClick={() => showToast(`Opened creator.link/${handleSlug} preview`)}
            style={{ backgroundColor: 'var(--booking-accent)' }}
            className="flex cursor-pointer items-center gap-1 rounded-[8px] px-3 py-1.5 text-[13px] font-medium text-white transition hover:opacity-90"
          >
            <ArrowUpRight size={14} />
            <span>Open</span>
          </button>
        </div>
      )}

      {/* Bottom Toast (C32 Decline Undo / C40b Changes Saved) */}
      {toast && (
        <div className="fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-3 rounded-[12px] bg-[var(--action-primary-dark)] px-4 py-2.5 text-[13px] font-medium text-white shadow-[0px_8px_24px_0px_#00000029]">
          <Check size={16} className="shrink-0 text-emerald-400" />
          <span className="whitespace-nowrap">{toast.message}</span>
          {toast.canUndo && (
            <button
              type="button"
              onClick={undoLastAction}
              className="cursor-pointer font-semibold text-[#a5b4fc] underline transition hover:text-white"
            >
              Undo
            </button>
          )}
          <button
            type="button"
            onClick={dismissToast}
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
