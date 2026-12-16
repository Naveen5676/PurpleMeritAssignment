/**
 * C41 / C42 — Availability: Unsaved changes (Modal, 440px).
 * Shown when leaving Manage Availability with dirty form edits.
 */
export function UnsavedChangesModal({
  isOpen,
  onDiscard,
  onSaveAndLeave,
  onKeepEditing,
}) {
  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="unsaved-modal-title"
    >
      <div
        className="fixed inset-0 bg-black/30 backdrop-blur-[2px]"
        onClick={onKeepEditing}
      />

      <div className="relative z-10 flex w-full max-w-[440px] flex-col gap-[16px] rounded-[16px] border border-[var(--border-default)] bg-white p-[24px] shadow-[0px_16px_48px_0px_#00000026]">
        <h2
          id="unsaved-modal-title"
          className="text-[18px] font-semibold text-[var(--text-primary)]"
        >
          Save your changes?
        </h2>

        <p className="text-[14px] leading-relaxed text-[var(--text-secondary)]">
          You changed your weekly hours. If you leave now, your edits won’t be published to your booking page.
        </p>

        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <button
            type="button"
            onClick={onDiscard}
            className="h-[42px] cursor-pointer rounded-[8px] border border-[var(--border-default)] bg-white text-[14px] font-semibold text-[var(--text-primary)] transition hover:bg-[var(--surface-base)]"
          >
            Discard
          </button>
          <button
            type="button"
            onClick={onSaveAndLeave}
            style={{ backgroundColor: 'var(--booking-accent)' }}
            className="h-[42px] cursor-pointer rounded-[8px] text-[14px] font-semibold text-white transition hover:opacity-90"
          >
            Save and leave
          </button>
        </div>

        <button
          type="button"
          onClick={onKeepEditing}
          className="w-full cursor-pointer py-1 text-center text-[13px] font-medium text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
        >
          Keep editing
        </button>
      </div>
    </div>
  )
}
