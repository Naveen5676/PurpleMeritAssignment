import { useNavigate } from 'react-router-dom'
import { ArrowUpRight, Calendar, Check, Handshake } from '@phosphor-icons/react'

import { useAuthFlow } from '../../context/useAuthFlow'
import { useBookings } from '../../context/useBookings'
import { DashboardLayout } from '../../components/bookings/DashboardLayout'

/**
 * C0 (alt) — Bookings: First-time intro (Hero + Get started).
 * Introduces 1:1 calls for fans and brands and guides creators to Manage Availability (C5).
 */
export function BookingsIntroPage() {
  const navigate = useNavigate()
  const { flowData } = useAuthFlow()
  const { hoursConfigured, showToast } = useBookings()

  const handleSlug = flowData.profile.username || 'aanya'
  const completedSteps = hoursConfigured ? 1 : 0

  const handleShareLink = () => {
    navigator.clipboard?.writeText(`https://creator.link/${handleSlug}`).catch(() => {})
    showToast(`Copied creator.link/${handleSlug} to clipboard`)
  }

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-[20px]">
        {/* Page Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-[28px] font-bold tracking-tight text-[var(--text-primary)]">
              Bookings
            </h1>
            <p className="mt-1 text-[14px] text-[var(--text-secondary)]">
              Get booked for 1:1 calls by fans and brands.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/bookings')}
            className="h-[40px] cursor-pointer rounded-[10px] border border-[var(--border-default)] bg-white px-4 text-[13px] font-semibold text-[var(--text-primary)] transition hover:bg-[var(--surface-base)]"
          >
            Go to Calls (C1)
          </button>
        </div>

        {/* Intro Hero Card (1094x404) */}
        <section className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-[20px] border border-[var(--border-default)] bg-white p-6 sm:p-10 lg:grid-cols-[1.25fr_360px]">
          <div className="flex flex-col items-start gap-4">
            <span
              style={{ color: 'var(--booking-accent)' }}
              className="text-[12px] font-semibold tracking-wider"
            >
              BOOKINGS · 1:1 CALLS
            </span>
            <h2 className="max-w-[492px] text-[30px] font-bold leading-[1.18] tracking-tight text-[var(--text-primary)] sm:text-[36px]">
              Get paid for your time, and let brands collab
            </h2>
            <p className="max-w-[520px] text-[15px] leading-relaxed text-[var(--text-secondary)]">
              Fans book paid video or voice calls with you, and brands request discovery calls — all on your schedule.
            </p>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => navigate('/bookings/availability')}
                style={{ backgroundColor: 'var(--booking-accent)' }}
                className="flex h-[48px] cursor-pointer items-center gap-2 rounded-[10px] px-[22px] text-[15px] font-semibold text-white transition hover:opacity-90"
              >
                <span>Set up bookings</span>
                <ArrowUpRight size={16} />
              </button>
            </div>

            <p className="text-[13px] text-[var(--text-tertiary)]">
              Takes about 3 minutes. Nothing goes live until you share your link.
            </p>
          </div>

          {/* Right Concentric Visual + Request Preview Card */}
          <div className="relative flex h-[280px] items-center justify-center sm:h-[300px]">
            <div className="absolute size-[280px] rounded-full border border-[var(--border-subtle)] bg-[var(--surface-base)]/40" />
            <div className="absolute size-[200px] rounded-full border border-[var(--border-subtle)] bg-white/70" />

            <div className="relative z-10 flex w-full max-w-[275px] flex-col gap-3">
              {/* Sample Fan Request Card Preview */}
              <div className="rounded-[14px] border border-[var(--border-default)] bg-white p-4 shadow-[0px_8px_24px_0px_#00000012]">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="flex size-[26px] items-center justify-center rounded-full bg-[var(--surface-base)] text-[11px] font-semibold">
                      P
                    </div>
                    <div>
                      <p className="text-[13px] font-semibold text-[var(--text-primary)]">
                        Priya Sharma
                      </p>
                      <p className="text-[11px] text-[var(--text-secondary)]">
                        Video · 30 min · Thu 4:00 PM
                      </p>
                    </div>
                  </div>
                  <span className="text-[13px] font-semibold text-[var(--text-primary)]">
                    ₹1,500
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  <span className="flex h-[34px] items-center justify-center rounded-[8px] border border-[var(--border-default)] text-[12px] font-semibold text-[var(--text-primary)]">
                    Decline
                  </span>
                  <span
                    style={{ backgroundColor: 'var(--booking-accent)' }}
                    className="flex h-[34px] items-center justify-center rounded-[8px] text-[12px] font-semibold text-white"
                  >
                    Accept
                  </span>
                </div>
              </div>

              {/* Brand Collab Floating Tag */}
              <div className="mx-auto inline-flex items-center gap-1.5 rounded-full border border-[var(--border-default)] bg-white px-3 py-1.5 text-[12px] font-medium text-[var(--text-primary)] shadow-sm">
                <Handshake
                  size={13}
                  style={{ color: 'var(--booking-accent)' }}
                />
                <span>Nike wants a collab call</span>
              </div>
            </div>
          </div>
        </section>

        {/* Get Started · 3 Steps Card */}
        <section className="overflow-hidden rounded-[20px] border border-[var(--border-default)] bg-white">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] px-6 py-4">
            <span className="text-[12px] font-semibold tracking-wider text-[var(--text-secondary)]">
              GET STARTED · 3 STEPS
            </span>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                <span
                  style={
                    completedSteps >= 1
                      ? { backgroundColor: 'var(--booking-accent)' }
                      : undefined
                  }
                  className={`h-[4px] w-[28px] rounded-full ${
                    completedSteps >= 1
                      ? ''
                      : 'bg-[var(--border-default)]'
                  }`}
                />
                <span className="h-[4px] w-[28px] rounded-full bg-[var(--border-default)]" />
              </div>
              <span className="text-[12px] font-medium text-[var(--text-secondary)]">
                {completedSteps} of 3 done
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[var(--border-subtle)] md:grid-cols-2 md:divide-x md:divide-y-0">
            {/* Step 1: Set your hours */}
            <div className="flex flex-col items-start gap-2.5 p-6 sm:p-7">
              <div
                className={`flex size-[30px] items-center justify-center rounded-full text-[13px] font-semibold ${
                  hoursConfigured
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-[var(--surface-base)] text-[var(--text-primary)]'
                }`}
              >
                {hoursConfigured ? <Check size={14} weight="bold" /> : '1'}
              </div>
              <h3 className="text-[16px] font-semibold text-[var(--text-primary)]">
                Set your hours
              </h3>
              <p className="text-[14px] text-[var(--text-secondary)]">
                Pick the days and times people can book video or voice calls with you.
              </p>
              <button
                type="button"
                onClick={() => navigate('/bookings/availability')}
                className="mt-2 flex h-[35px] cursor-pointer items-center gap-2 rounded-[8px] border border-[var(--border-default)] bg-white px-3.5 text-[13px] font-semibold text-[var(--text-primary)] transition hover:bg-[var(--surface-base)]"
              >
                <Calendar size={14} />
                <span>{hoursConfigured ? 'Edit hours' : 'Set hours'}</span>
              </button>
            </div>

            {/* Step 3 (Optional): Share your link */}
            <div className="flex flex-col items-start gap-2.5 p-6 sm:p-7">
              <div className="flex size-[30px] items-center justify-center rounded-full bg-[var(--surface-base)] text-[13px] font-semibold text-[var(--text-primary)]">
                3
              </div>
              <div className="flex items-center gap-2">
                <h3 className="text-[16px] font-semibold text-[var(--text-primary)]">
                  Share your link
                </h3>
                <span className="rounded-full bg-[var(--surface-base)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
                  Optional
                </span>
              </div>
              <p className="text-[14px] text-[var(--text-secondary)]">
                Add your booking link to your bio, stories, and link-in-bio page so fans can book you.
              </p>
              <button
                type="button"
                onClick={handleShareLink}
                className="mt-2 flex h-[35px] cursor-pointer items-center gap-2 rounded-[8px] border border-[var(--border-default)] bg-white px-3.5 text-[13px] font-semibold text-[var(--text-primary)] transition hover:bg-[var(--surface-base)]"
              >
                <span>Copy creator.link/{handleSlug}</span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </DashboardLayout>
  )
}
