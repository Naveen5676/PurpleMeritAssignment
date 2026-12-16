import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowUpRight,
  Broadcast,
  Calendar,
  CaretRight,
  Clock,
  DotsThree,
  LinkSimple,
  Phone,
  Sparkle,
  TrendUp,
  VideoCamera,
} from '@phosphor-icons/react'

import { useAuthFlow } from '../../context/useAuthFlow'
import { useBookings } from '../../context/useBookings'
import { DashboardLayout } from '../../components/bookings/DashboardLayout'
import { RequestDetailsDrawer } from '../../components/bookings/RequestDetailsDrawer'
import { DeclineRequestModal } from '../../components/bookings/DeclineRequestModal'
import { CallNotificationToast } from '../../components/bookings/CallNotificationToast'

const KPI_CARDS = [
  { label: 'Total live streams', value: '1,000', delta: '+12 from last week' },
  { label: 'Total video calls', value: '1,000', delta: '+12 from last week' },
  { label: 'Total audio calls', value: '1,000', delta: '+12 from last week' },
  { label: 'Total bookings', value: '1,000', delta: '+12 from last week' },
]

/**
 * C1 / C23 / C32 / C36 / C48 / C49 / C50 / C51 — Calls: Landing (Fans).
 * Displays KPI cards, pending fan requests, upcoming calls, Next Call Card states,
 * Request Details side drawer (C23), Decline Modal (C36), and Live Notifications (C51/C51b).
 */
export function CallsLandingPage() {
  const navigate = useNavigate()
  const { flowData } = useAuthFlow()
  const {
    pendingRequests,
    upcomingCalls,
    pastCalls,
    acceptRequest,
    declineRequest,
    cancelUpcomingCall,
    showToast,
  } = useBookings()

  const [showPastCalls, setShowPastCalls] = useState(false)
  // C23 side drawer item ({ item, mode: 'request' | 'upcoming' })
  const [drawerState, setDrawerState] = useState(null)
  // C36 decline modal request
  const [declineTarget, setDeclineTarget] = useState(null)
  // C49 more menu popover open call ID
  const [openMoreId, setOpenMoreId] = useState(null)
  // Preview state for Next Call Card: 'default' (C1) | 'soon' (C48) | 'live' (C50)
  const [nextCallState, setNextCallState] = useState('default')
  // Preview state for C51 / C51b top-right live call notification
  const [liveAlertMode, setLiveAlertMode] = useState(null)
  const [copiedLink, setCopiedLink] = useState(false)

  const handleSlug = flowData.profile.username || 'aanya'
  const nextCall = upcomingCalls[0]

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(`https://creator.link/${handleSlug}`).catch(() => {})
    setCopiedLink(true)
    setTimeout(() => setCopiedLink(false), 2000)
  }

  const handleAcceptFromDrawer = (requestId) => {
    acceptRequest(requestId)
    setDrawerState(null)
  }

  const handleDeclineConfirm = (requestId, formValues) => {
    declineRequest(requestId, formValues)
    setDeclineTarget(null)
    setDrawerState(null)
  }

  return (
    <DashboardLayout showFloatingLink>
      <div className="flex flex-col gap-[24px]">
        {/* Page Header (3:3929) */}
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-[26px] font-bold tracking-tight text-[var(--text-primary)]">
              Calls
            </h1>
            <p className="mt-1 text-[14px] text-[var(--text-secondary)]">
              Manage 1:1 call requests from fans and brands.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => navigate('/bookings/intro')}
              className="h-[42px] cursor-pointer rounded-[10px] border border-[var(--border-default)] bg-white px-4 text-[13px] font-semibold text-[var(--text-secondary)] transition hover:bg-[var(--surface-base)] hover:text-[var(--text-primary)]"
            >
              First-time intro (C0)
            </button>
            <button
              type="button"
              onClick={() => navigate('/bookings/availability')}
              className="flex h-[42px] cursor-pointer items-center gap-2 rounded-[10px] border border-[var(--border-default)] bg-white px-[18px] text-[14px] font-semibold text-[var(--text-primary)] transition hover:bg-[var(--surface-base)]"
            >
              <Calendar size={16} />
              <span>Manage availability</span>
            </button>
          </div>
        </header>

        {/* 4 Top KPI Stat Cards (3:9656) */}
        <section className="grid grid-cols-1 gap-4 border-b border-[var(--border-subtle)] pb-6 sm:grid-cols-2 xl:grid-cols-4">
          {KPI_CARDS.map((card) => (
            <div
              key={card.label}
              className="flex flex-col justify-between rounded-[14px] border border-[var(--border-default)] bg-white p-4"
            >
              <div className="flex items-start gap-2.5">
                <div className="flex size-[26px] shrink-0 items-center justify-center rounded-[7px] bg-[var(--surface-base)] text-[var(--text-primary)]">
                  <Broadcast size={15} />
                </div>
                <div>
                  <p className="text-[13px] font-medium text-[var(--text-secondary)]">
                    {card.label}
                  </p>
                  <p className="mt-0.5 text-[20px] font-bold text-[var(--text-primary)]">
                    {card.value}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-1.5 text-[12px] font-medium text-emerald-700">
                <TrendUp size={15} />
                <span>{card.delta}</span>
              </div>
            </div>
          ))}
        </section>

        {/* Main 2-Column Body (736px Left + 340px Right) */}
        <div className="grid grid-cols-1 items-start gap-[24px] xl:grid-cols-[1fr_340px]">
          {/* Left Column */}
          <div className="flex min-w-0 flex-col gap-[24px]">
            {/* Top Bar: UI State Preview Triggers + Past calls link */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="mr-1 text-[11px] font-medium text-[var(--text-tertiary)]">
                  Preview state:
                </span>
                <button
                  type="button"
                  onClick={() => setNextCallState('default')}
                  style={
                    nextCallState === 'default'
                      ? { backgroundColor: 'var(--booking-accent)' }
                      : undefined
                  }
                  className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[11px] font-medium transition ${
                    nextCallState === 'default'
                      ? 'text-white'
                      : 'border border-[var(--border-default)] bg-white text-[var(--text-secondary)]'
                  }`}
                >
                  C1 Default
                </button>
                <button
                  type="button"
                  onClick={() => setNextCallState('soon')}
                  style={
                    nextCallState === 'soon'
                      ? { backgroundColor: 'var(--booking-accent)' }
                      : undefined
                  }
                  className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[11px] font-medium transition ${
                    nextCallState === 'soon'
                      ? 'text-white'
                      : 'border border-[var(--border-default)] bg-white text-[var(--text-secondary)]'
                  }`}
                >
                  C48 10m before
                </button>
                <button
                  type="button"
                  onClick={() => setNextCallState('live')}
                  style={
                    nextCallState === 'live'
                      ? { backgroundColor: 'var(--booking-accent)' }
                      : undefined
                  }
                  className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[11px] font-medium transition ${
                    nextCallState === 'live'
                      ? 'text-white'
                      : 'border border-[var(--border-default)] bg-white text-[var(--text-secondary)]'
                  }`}
                >
                  C50 Live now
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLiveAlertMode((prev) =>
                      prev === 'upcoming' ? 'live' : prev === 'live' ? null : 'upcoming',
                    )
                  }
                  style={{ color: 'var(--booking-accent)' }}
                  className="cursor-pointer rounded-full border border-[var(--border-default)] bg-white px-2.5 py-0.5 text-[11px] font-medium hover:bg-[var(--surface-base)]"
                >
                  {liveAlertMode ? `Alert: ${liveAlertMode} (next)` : 'C51 Alert'}
                </button>
              </div>

              <button
                type="button"
                onClick={() => setShowPastCalls((prev) => !prev)}
                className="flex cursor-pointer items-center gap-1 text-[13px] font-semibold text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
              >
                <span>{showPastCalls ? 'Active calls' : 'Past calls'}</span>
                <CaretRight size={12} />
              </button>
            </div>

            {showPastCalls ? (
              /* Past Calls List */
              <section className="flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-[12px] font-semibold tracking-wider text-[var(--text-secondary)]">
                    PAST CALLS
                  </span>
                  <span className="rounded-full bg-[var(--surface-base)] px-2 py-0.5 text-[12px] font-semibold text-[var(--text-primary)]">
                    {pastCalls.length}
                  </span>
                </div>

                <div className="divide-y divide-[var(--border-subtle)] overflow-hidden rounded-[16px] border border-[var(--border-default)] bg-white">
                  {pastCalls.map((call) => (
                    <div
                      key={call.id}
                      className="flex flex-wrap items-center justify-between gap-4 px-5 py-4"
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex size-[54px] shrink-0 flex-col items-center justify-center rounded-[10px] bg-[var(--surface-base)]">
                          <span className="text-[10px] font-semibold text-[var(--text-tertiary)]">
                            {call.dayLabel}
                          </span>
                          <span className="text-[17px] font-bold leading-tight text-[var(--text-primary)]">
                            {call.dateNum}
                          </span>
                        </div>
                        <div>
                          <p className="text-[14px] font-semibold text-[var(--text-primary)]">
                            {call.name}
                          </p>
                          <p className="mt-0.5 text-[13px] text-[var(--text-secondary)]">
                            {call.timeRange} · {call.callType} · {call.duration} · {call.price}
                          </p>
                        </div>
                      </div>

                      <span className="rounded-full bg-emerald-50 px-3 py-1 text-[12px] font-medium text-emerald-700">
                        {call.status}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            ) : (
              <>
                {/* NEEDS YOUR RESPONSE (3:3943) */}
                <section className="flex flex-col gap-[12px]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[12px] font-semibold tracking-wider text-[var(--text-secondary)]">
                        NEEDS YOUR RESPONSE
                      </span>
                      <span
                        style={{ backgroundColor: 'var(--booking-accent)' }}
                        className="flex h-[20px] min-w-[22px] items-center justify-center rounded-full px-1.5 text-[11px] font-semibold text-white"
                      >
                        {pendingRequests.length}
                      </span>
                    </div>
                    <span className="text-[12px] text-[var(--text-tertiary)]">
                      Requests expire if not answered in 48h
                    </span>
                  </div>

                  {pendingRequests.length === 0 ? (
                    <div className="rounded-[16px] border border-[var(--border-default)] bg-white p-8 text-center">
                      <p className="text-[15px] font-semibold text-[var(--text-primary)]">
                        All caught up!
                      </p>
                      <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
                        No pending fan requests right now.
                      </p>
                    </div>
                  ) : (
                    pendingRequests.map((req) => {
                      const CallIcon = req.callType === 'Voice' ? Phone : VideoCamera
                      return (
                        <article
                          key={req.id}
                          className="flex flex-col gap-[14px] rounded-[16px] border border-[var(--border-default)] bg-white p-[21px]"
                        >
                          {/* Top Row */}
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="flex items-start gap-2.5">
                              <div className="flex size-[28px] shrink-0 items-center justify-center rounded-full bg-[var(--surface-base)] text-[12px] font-semibold text-[var(--text-primary)]">
                                {req.initial}
                              </div>
                              <div>
                                <div className="flex flex-wrap items-center gap-2">
                                  <h2 className="text-[15px] font-semibold text-[var(--text-primary)]">
                                    {req.name}
                                  </h2>
                                  <span className="inline-flex items-center gap-1 rounded-full bg-[var(--surface-base)] px-2.5 py-0.5 text-[12px] font-medium text-[var(--text-primary)]">
                                    <CallIcon size={12} />
                                    {req.callType} · {req.duration}
                                  </span>
                                </div>
                                <p className="mt-0.5 text-[13px] text-[var(--text-secondary)]">
                                  {req.handle} · {req.badge}
                                </p>
                              </div>
                            </div>

                            <div className="flex flex-col items-end gap-1.5">
                              <span className="text-[15px] font-bold text-[var(--text-primary)]">
                                {req.price}
                              </span>
                              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[12px] font-medium text-amber-800">
                                <Clock size={11} />
                                {req.respondIn}
                              </span>
                            </div>
                          </div>

                          {/* Meta Row */}
                          <div className="flex flex-col gap-2">
                            <div className="flex items-center gap-1.5 text-[13px] text-[var(--text-primary)]">
                              <Calendar size={14} className="text-[var(--text-secondary)]" />
                              <span>{req.when}</span>
                            </div>
                            {req.conflictNote && (
                              <div className="inline-flex w-fit items-center gap-1.5 rounded-[8px] bg-amber-50/90 px-2.5 py-1 text-[12px] font-medium text-amber-900">
                                <Clock size={11} />
                                <span>{req.conflictNote}</span>
                              </div>
                            )}
                          </div>

                          {/* Actions Row */}
                          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                            <button
                              type="button"
                              onClick={() =>
                                setDrawerState({ item: req, mode: 'request' })
                              }
                              className="flex cursor-pointer items-center gap-1 text-[13px] font-semibold text-[var(--text-primary)] transition hover:opacity-75"
                            >
                              <span>View details</span>
                              <CaretRight size={12} />
                            </button>

                            <div className="flex items-center gap-2.5">
                              <button
                                type="button"
                                onClick={() => setDeclineTarget(req)}
                                className="h-[35px] cursor-pointer rounded-[8px] border border-[var(--border-default)] bg-white px-[15px] text-[13px] font-semibold text-[var(--text-primary)] transition hover:bg-[var(--surface-base)]"
                              >
                                Decline
                              </button>
                              <button
                                type="button"
                                onClick={() => acceptRequest(req.id)}
                                style={{ backgroundColor: 'var(--booking-accent)' }}
                                className="h-[33px] cursor-pointer rounded-[8px] px-[14px] text-[13px] font-semibold text-white transition hover:opacity-90"
                              >
                                Accept
                              </button>
                            </div>
                          </div>
                        </article>
                      )
                    })
                  )}
                </section>

                {/* UPCOMING (3:4013) */}
                <section className="flex flex-col gap-[12px]">
                  <div className="flex items-center gap-2">
                    <span className="text-[12px] font-semibold tracking-wider text-[var(--text-secondary)]">
                      UPCOMING
                    </span>
                    <span className="flex h-[20px] min-w-[22px] items-center justify-center rounded-full bg-[var(--surface-base)] px-1.5 text-[11px] font-semibold text-[var(--text-primary)]">
                      {upcomingCalls.length}
                    </span>
                  </div>

                  <div className="divide-y divide-[var(--border-subtle)] rounded-[16px] border border-[var(--border-default)] bg-white">
                    {upcomingCalls.length === 0 ? (
                      <div className="p-8 text-center text-[13px] text-[var(--text-secondary)]">
                        No upcoming calls scheduled.
                      </div>
                    ) : (
                      upcomingCalls.map((call) => {
                        const CallIcon = call.callType === 'Voice' ? Phone : VideoCamera
                        return (
                          <div
                            key={call.id}
                            className="relative flex flex-wrap items-center justify-between gap-4 px-[20px] py-[16px]"
                          >
                            <div className="flex items-center gap-4">
                              <div className="flex size-[54px] shrink-0 flex-col items-center justify-center rounded-[10px] bg-[var(--surface-base)]">
                                <span className="text-[10px] font-semibold text-[var(--text-tertiary)]">
                                  {call.dayLabel}
                                </span>
                                <span className="text-[18px] font-bold leading-tight text-[var(--text-primary)]">
                                  {call.dateNum}
                                </span>
                              </div>

                              <div className="flex items-center gap-2.5">
                                <div className="flex size-[26px] shrink-0 items-center justify-center rounded-full bg-[var(--surface-base)] text-[11px] font-semibold text-[var(--text-primary)]">
                                  {call.initial}
                                </div>
                                <div>
                                  <p className="text-[14px] font-semibold text-[var(--text-primary)]">
                                    {call.name}
                                  </p>
                                  <p className="mt-0.5 flex items-center gap-1.5 text-[13px] text-[var(--text-secondary)]">
                                    <CallIcon size={13} />
                                    <span>
                                      {call.timeRange} · {call.callType} · {call.duration} · {call.price}
                                    </span>
                                  </p>
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-2.5">
                              {call.startsIn ? (
                                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--surface-base)] px-3 py-1 text-[12px] font-medium text-[var(--text-primary)]">
                                  <Clock size={12} />
                                  {call.startsIn}
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setDrawerState({ item: call, mode: 'upcoming' })
                                  }
                                  className="h-[35px] cursor-pointer rounded-[8px] border border-[var(--border-default)] bg-white px-[15px] text-[13px] font-semibold text-[var(--text-primary)] transition hover:bg-[var(--surface-base)]"
                                >
                                  Details
                                </button>
                              )}

                              <div className="relative">
                                <button
                                  type="button"
                                  aria-label={`More actions for ${call.name}`}
                                  onClick={() =>
                                    setOpenMoreId((prev) =>
                                      prev === call.id ? null : call.id,
                                    )
                                  }
                                  className="flex size-[34px] cursor-pointer items-center justify-center rounded-[8px] border border-[var(--border-default)] text-[var(--text-primary)] transition hover:bg-[var(--surface-base)]"
                                >
                                  <DotsThree size={18} weight="bold" />
                                </button>

                                {/* C49 — Upcoming call More menu (200x49) */}
                                {openMoreId === call.id && (
                                  <div className="absolute right-0 top-10 z-20 w-[200px] rounded-[12px] border border-[var(--border-default)] bg-white p-[7px] shadow-[0px_10px_28px_0px_#0000001a]">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setOpenMoreId(null)
                                        setDrawerState({
                                          item: call,
                                          mode: 'upcoming',
                                        })
                                      }}
                                      className="flex h-[35px] w-full cursor-pointer items-center rounded-[8px] px-3 text-left text-[13px] font-medium text-[var(--text-primary)] hover:bg-[var(--surface-base)]"
                                    >
                                      View details
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setOpenMoreId(null)
                                        cancelUpcomingCall(call.id)
                                      }}
                                      className="flex h-[35px] w-full cursor-pointer items-center rounded-[8px] px-3 text-left text-[13px] font-medium text-[var(--color-error)] hover:bg-red-50"
                                    >
                                      Cancel call
                                    </button>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        )
                      })
                    )}
                  </div>
                </section>
              </>
            )}
          </div>

          {/* Right Column (340px) */}
          <aside className="flex flex-col gap-[16px]">
            {/* Next Call Card (supports C1 / C48 / C50 visual states) */}
            {nextCall && (
              <div className="rounded-[16px] border border-[var(--border-default)] bg-white p-[20px]">
                <div className="flex items-center justify-between">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[12px] font-semibold ${
                      nextCallState === 'live'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-[var(--surface-base)] text-[var(--text-primary)]'
                    }`}
                  >
                    {nextCallState === 'live' ? 'Live now' : 'Next call'}
                  </span>
                  <span className="text-[12px] font-medium text-[var(--text-secondary)]">
                    {nextCallState === 'live'
                      ? 'Started 1m ago'
                      : nextCallState === 'soon'
                        ? 'in 8 min'
                        : 'in 2h 15m'}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-3">
                  <div className="flex size-[40px] shrink-0 items-center justify-center rounded-full bg-[var(--surface-base)] text-[15px] font-semibold text-[var(--text-primary)]">
                    {nextCall.initial}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-[15px] font-semibold text-[var(--text-primary)]">
                      {nextCall.name}
                    </p>
                    <p className="truncate text-[13px] text-[var(--text-secondary)]">
                      Today · 4:00 PM · {nextCall.callType} · {nextCall.duration}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    showToast(
                      nextCallState === 'live'
                        ? `Joined live call with ${nextCall.name}`
                        : `Opened pre-call lobby for ${nextCall.name}`,
                    )
                  }
                  style={
                    nextCallState !== 'default'
                      ? { backgroundColor: 'var(--booking-accent)' }
                      : undefined
                  }
                  className={`mt-4 flex h-[36px] w-full cursor-pointer items-center justify-center rounded-[8px] text-[13px] font-semibold transition ${
                    nextCallState === 'default'
                      ? 'bg-[var(--surface-base)] text-[var(--text-primary)] hover:bg-[#e7e5df]'
                      : 'text-white hover:opacity-90'
                  }`}
                >
                  {nextCallState === 'live' ? 'Join now' : 'Open lobby'}
                </button>

                <p className="mt-3 text-[12px] text-[var(--text-tertiary)]">
                  {nextCallState === 'live'
                    ? `${nextCall.name.split(' ')[0]} is waiting in the call room`
                    : nextCallState === 'soon'
                      ? 'Join window is open · test mic & camera'
                      : 'Join button activates 10 minutes before start'}
                </p>
              </div>
            )}

            {/* AI Banner (3:4086) */}
            <div className="flex items-center gap-3 rounded-[16px] border border-[var(--border-default)] bg-white px-[17px] py-[13px]">
              <Sparkle
                size={16}
                weight="fill"
                style={{ color: 'var(--booking-accent)' }}
                className="shrink-0"
              />
              <p className="min-w-0 flex-1 text-[13px] leading-snug text-[var(--text-primary)]">
                Your AI agent spoke with 2 brands — Zomato &amp; Nykaa
              </p>
              <button
                type="button"
                onClick={() => showToast('Brand call threads live in Brands & Work.')}
                className="flex shrink-0 cursor-pointer items-center gap-1 text-[12px] font-semibold text-[var(--text-primary)] hover:opacity-75"
              >
                <span>View</span>
                <CaretRight size={12} />
              </button>
            </div>

            {/* Booking Link Card (3:4886) */}
            <div className="rounded-[16px] border border-[var(--border-default)] bg-white p-[21px]">
              <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">
                Your booking link
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                One link for everyone — bio, stories, emails. Fans and brands both book here.
              </p>

              <div className="mt-3.5 flex h-[47px] items-center justify-between gap-2 rounded-[10px] border border-[var(--border-default)] bg-[var(--surface-base)] px-3">
                <div className="flex min-w-0 items-center gap-2">
                  <LinkSimple size={14} className="shrink-0 text-[var(--text-secondary)]" />
                  <span className="truncate text-[13px] font-medium text-[var(--text-primary)]">
                    creator.link/{handleSlug}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="h-[33px] shrink-0 cursor-pointer rounded-[8px] border border-[var(--border-default)] bg-white px-3 text-[12px] font-semibold text-[var(--text-primary)] hover:bg-[var(--action-secondary)]"
                >
                  {copiedLink ? 'Copied' : 'Copy'}
                </button>
              </div>

              <button
                type="button"
                onClick={() => showToast(`Previewing creator.link/${handleSlug}`)}
                className="mt-3 flex cursor-pointer items-center gap-1 text-[12px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <ArrowUpRight size={12} />
                <span>Preview booking page</span>
              </button>
            </div>
          </aside>
        </div>
      </div>

      {/* C23 Side Drawer */}
      <RequestDetailsDrawer
        item={drawerState?.item}
        mode={drawerState?.mode}
        onClose={() => setDrawerState(null)}
        onAccept={handleAcceptFromDrawer}
        onDecline={(req) => {
          setDrawerState(null)
          setDeclineTarget(req)
        }}
        onCancelCall={(callId) => {
          cancelUpcomingCall(callId)
          setDrawerState(null)
        }}
      />

      {/* C36 Decline Request Modal (RHF + Zod) */}
      <DeclineRequestModal
        request={declineTarget}
        onCancel={() => setDeclineTarget(null)}
        onConfirmDecline={handleDeclineConfirm}
      />

      {/* C51 / C51b Top-right Live Call Notification */}
      <CallNotificationToast
        mode={liveAlertMode}
        onClose={() => setLiveAlertMode(null)}
        onRemindLater={() => {
          setLiveAlertMode(null)
          showToast('We’ll remind you again 5 minutes before the call')
        }}
        onOpenLobby={() => {
          setLiveAlertMode(null)
          showToast('Joined call lobby with Kabir Singh')
        }}
      />
    </DashboardLayout>
  )
}
