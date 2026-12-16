import { Calendar, Clock, Phone, VideoCamera, Wallet, X } from '@phosphor-icons/react'

/**
 * C23 — Calls: View details · Fan request (Side panel, 500px right drawer).
 * Also supports inspecting confirmed Upcoming calls when `mode="upcoming"`.
 */
export function RequestDetailsDrawer({
  item,
  mode = 'request',
  onClose,
  onAccept,
  onDecline,
  onCancelCall,
}) {
  if (!item) return null

  const CallIcon = item.callType === 'Voice' ? Phone : VideoCamera

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Call details"
    >
      {/* Backdrop Scrim */}
      <div
        className="fixed inset-0 bg-black/25 backdrop-blur-[1px]"
        onClick={onClose}
      />

      {/* 500px Drawer */}
      <div className="relative z-10 flex h-full w-full max-w-[500px] flex-col justify-between bg-white shadow-[-8px_0px_32px_0px_#0000001a]">
        <div className="overflow-y-auto p-[28px]">
          {/* Drawer Header */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-[14px]">
              <div className="flex size-[52px] shrink-0 items-center justify-center rounded-full bg-[var(--surface-base)] text-[18px] font-semibold text-[var(--text-primary)]">
                {item.initial}
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="text-[20px] font-semibold leading-tight text-[var(--text-primary)]">
                  {item.name}
                </h2>
                <p className="text-[13px] text-[var(--text-secondary)]">
                  {item.handle || '@fan'} · {item.memberSince || 'Confirmed booking'}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-1.5">
                  {item.badge && (
                    <span className="rounded-full bg-[var(--surface-base)] px-2.5 py-0.5 text-[12px] font-medium text-[var(--text-primary)]">
                      {item.badge}
                    </span>
                  )}
                  {item.respondIn && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[12px] font-medium text-amber-800">
                      <Clock size={11} />
                      {item.respondIn}
                    </span>
                  )}
                  {item.startsIn && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[12px] font-medium text-emerald-700">
                      <Clock size={11} />
                      {item.startsIn}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close details"
              className="cursor-pointer rounded-lg p-1 text-[var(--text-secondary)] transition hover:bg-[var(--surface-base)] hover:text-[var(--text-primary)]"
            >
              <X size={18} />
            </button>
          </div>

          <hr className="my-5 border-[var(--border-subtle)]" />

          {/* Details List */}
          <div className="flex flex-col gap-4">
            <div className="flex items-start gap-3">
              <div className="flex size-[32px] shrink-0 items-center justify-center rounded-[8px] bg-[var(--surface-base)] text-[var(--text-primary)]">
                <CallIcon size={15} />
              </div>
              <div>
                <p className="text-[12px] font-medium text-[var(--text-tertiary)]">
                  Call
                </p>
                <p className="text-[14px] font-medium text-[var(--text-primary)]">
                  {item.callType} call · {item.duration}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex size-[32px] shrink-0 items-center justify-center rounded-[8px] bg-[var(--surface-base)] text-[var(--text-primary)]">
                <Calendar size={15} />
              </div>
              <div>
                <p className="text-[12px] font-medium text-[var(--text-tertiary)]">
                  When
                </p>
                <p className="text-[14px] font-medium text-[var(--text-primary)]">
                  {item.whenFull || item.when}
                </p>
                {item.conflictNote && (
                  <p className="mt-1 text-[12px] text-amber-700">
                    {item.conflictNote}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex size-[32px] shrink-0 items-center justify-center rounded-[8px] bg-[var(--surface-base)] text-[var(--text-primary)]">
                <Wallet size={15} />
              </div>
              <div>
                <p className="text-[12px] font-medium text-[var(--text-tertiary)]">
                  Payment
                </p>
                <p className="text-[14px] font-medium text-[var(--text-primary)]">
                  {item.price} paid
                </p>
                <p className="mt-0.5 text-[12px] leading-relaxed text-[var(--text-secondary)]">
                  {item.paymentNote || 'Payment confirmed and scheduled for payout after the call.'}
                </p>
              </div>
            </div>
          </div>

          {/* Fan Message Card */}
          {item.message && (
            <div className="mt-5 rounded-[12px] border border-[var(--border-default)] bg-[var(--action-secondary)] p-4">
              <p className="text-[12px] font-semibold text-[var(--text-secondary)]">
                Message from {item.name.split(' ')[0]}
              </p>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--text-primary)]">
                {item.message}
              </p>
            </div>
          )}
        </div>

        {/* Sticky Footer */}
        <div className="flex items-center justify-end gap-2.5 border-t border-[var(--border-subtle)] px-[28px] py-4">
          {mode === 'request' ? (
            <>
              <button
                type="button"
                onClick={() => onDecline(item)}
                className="h-[40px] cursor-pointer rounded-[8px] border border-[var(--border-default)] bg-white px-[19px] text-[14px] font-semibold text-[var(--text-primary)] transition hover:bg-[var(--surface-base)]"
              >
                Decline
              </button>
              <button
                type="button"
                onClick={() => onAccept(item.id)}
                style={{ backgroundColor: 'var(--booking-accent)' }}
                className="h-[40px] cursor-pointer rounded-[8px] px-[18px] text-[14px] font-semibold text-white transition hover:opacity-90"
              >
                Accept
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onCancelCall?.(item.id)}
                className="h-[40px] cursor-pointer rounded-[8px] border border-[var(--border-default)] bg-white px-4 text-[14px] font-semibold text-[var(--color-error)] transition hover:bg-red-50"
              >
                Cancel call
              </button>
              <button
                type="button"
                onClick={onClose}
                style={{ backgroundColor: 'var(--booking-accent)' }}
                className="h-[40px] cursor-pointer rounded-[8px] px-5 text-[14px] font-semibold text-white transition hover:opacity-90"
              >
                Done
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
