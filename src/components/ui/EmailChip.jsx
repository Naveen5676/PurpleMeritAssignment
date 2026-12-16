/**
 * Read-only email summary chip shown on 3b, 3c, 3b-recovery-1, and 3b-recovery-2.
 * Clicking "Edit" returns the user to the 3a entry screen.
 */
export function EmailChip({ email, onEdit }) {
  return (
    <div className="flex h-[56px] w-full items-center justify-between gap-3 rounded-[8px] bg-[var(--surface-base)] px-[16px]">
      <p className="truncate text-[16px] font-normal leading-[24px] text-[var(--text-primary)]">
        {email}
      </p>
      <button
        type="button"
        onClick={onEdit}
        className="shrink-0 cursor-pointer text-[16px] font-semibold leading-[24px] text-[var(--action-primary-dark)] transition hover:opacity-75"
      >
        Edit
      </button>
    </div>
  )
}
