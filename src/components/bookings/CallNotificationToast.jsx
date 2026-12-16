import { VideoCamera, X } from '@phosphor-icons/react'

/**
 * C51 / C51b — Top-right live call notification toast (360px).
 * - mode="upcoming": "STARTS IN 10 MIN" (Remind me in 5 min / Open lobby)
 * - mode="live": "LIVE NOW" (Dismiss / Join now)
 */
export function CallNotificationToast({
  mode,
  onClose,
  onRemindLater,
  onOpenLobby,
}) {
  if (!mode) return null

  const isLive = mode === 'live'

  return (
    <div
      className="fixed right-5 top-5 z-40 flex w-[calc(100vw-2.5rem)] max-w-[360px] flex-col gap-3 rounded-[16px] border border-[var(--border-default)] bg-white p-[17px] shadow-[0px_12px_32px_0px_#0000001f]"
      role="status"
    >
      <div className="flex items-start gap-3">
        <div className="flex size-[40px] shrink-0 items-center justify-center rounded-full bg-[var(--surface-base)] text-[15px] font-semibold text-[var(--text-primary)]">
          K
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            {isLive && (
              <span className="size-[8px] rounded-full bg-emerald-500" />
            )}
            <span
              style={!isLive ? { color: 'var(--booking-accent)' } : undefined}
              className={`text-[11px] font-bold tracking-wider ${
                isLive ? 'text-emerald-700' : ''
              }`}
            >
              {isLive ? 'LIVE NOW' : 'STARTS IN 10 MIN'}
            </span>
          </div>

          <p className="mt-0.5 text-[14px] font-semibold leading-snug text-[var(--text-primary)]">
            {isLive
              ? 'Kabir is waiting — your call has started'
              : 'Your call with Kabir is coming up'}
          </p>
          <p className="mt-0.5 text-[12px] text-[var(--text-secondary)]">
            Kabir Singh · Video · 30 min
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close notification"
          className="cursor-pointer text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
        >
          <X size={14} />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={isLive ? onClose : onRemindLater}
          className="h-[35px] cursor-pointer rounded-[8px] border border-[var(--border-default)] bg-white text-[13px] font-medium text-[var(--text-primary)] transition hover:bg-[var(--surface-base)]"
        >
          {isLive ? 'Dismiss' : 'Remind me in 5 min'}
        </button>
        <button
          type="button"
          onClick={onOpenLobby}
          style={{ backgroundColor: 'var(--booking-accent)' }}
          className="flex h-[35px] cursor-pointer items-center justify-center gap-1.5 rounded-[8px] text-[13px] font-medium text-white transition hover:opacity-90"
        >
          <VideoCamera size={14} />
          <span>{isLive ? 'Join now' : 'Open lobby'}</span>
        </button>
      </div>
    </div>
  )
}
