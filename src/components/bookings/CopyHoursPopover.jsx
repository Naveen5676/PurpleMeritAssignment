import { useState } from 'react'
import { Check } from '@phosphor-icons/react'

/**
 * C26 / C26b — Availability: Copy hours (Popover, 280px).
 * Lets the creator copy a day's time blocks onto any other days of the week.
 * Automatically notes when selected days already match (C26b).
 */
export function CopyHoursPopover({ sourceDay, allDays, onCancel, onApply }) {
  const otherDays = allDays.filter((d) => d.day !== sourceDay.day)

  const [selectedDays, setSelectedDays] = useState(() =>
    otherDays.filter((d) => d.enabled).map((d) => d.day),
  )

  const toggleDay = (dayName) => {
    setSelectedDays((prev) =>
      prev.includes(dayName)
        ? prev.filter((d) => d !== dayName)
        : [...prev, dayName],
    )
  }

  const formatBlocksSummary = (blocks) =>
    blocks.length
      ? blocks.map((b) => `${b.start} – ${b.end}`).join(', ')
      : 'Unavailable'

  const sourceSignature = JSON.stringify(
    sourceDay.blocks.map((b) => `${b.start}-${b.end}`),
  )

  // C26b check: detect if all selected target days already have identical hours
  const allSelectedAlreadyMatch =
    selectedDays.length > 0 &&
    selectedDays.every((targetName) => {
      const target = allDays.find((d) => d.day === targetName)
      if (!target || target.enabled !== sourceDay.enabled) return false
      const targetSig = JSON.stringify(
        target.blocks.map((b) => `${b.start}-${b.end}`),
      )
      return targetSig === sourceSignature
    })

  return (
    <div className="absolute right-0 top-10 z-30 w-[280px] rounded-[14px] border border-[var(--border-default)] bg-white p-[17px] shadow-[0px_12px_32px_0px_#0000001f]">
      <p className="text-[14px] font-semibold text-[var(--text-primary)]">
        Copy {sourceDay.day}’s hours to
      </p>
      <p className="mt-1 text-[12px] text-[var(--text-secondary)]">
        {formatBlocksSummary(sourceDay.blocks)}
      </p>

      <div className="mt-3 flex flex-col gap-2">
        {otherDays.map((dayObj) => {
          const checked = selectedDays.includes(dayObj.day)
          return (
            <button
              key={dayObj.day}
              type="button"
              onClick={() => toggleDay(dayObj.day)}
              className="flex cursor-pointer items-center justify-between py-0.5 text-left"
            >
              <span className="flex items-center gap-2.5">
                <span
                  style={
                    checked
                      ? {
                          backgroundColor: 'var(--booking-accent)',
                          borderColor: 'var(--booking-accent)',
                        }
                      : undefined
                  }
                  className={`flex size-[18px] items-center justify-center rounded-[5px] border transition ${
                    checked
                      ? 'text-white'
                      : 'border-[var(--border-default)] bg-white'
                  }`}
                >
                  {checked && <Check size={12} weight="bold" />}
                </span>
                <span className="text-[13px] font-medium text-[var(--text-primary)]">
                  {dayObj.day}
                </span>
              </span>
              {!dayObj.enabled && (
                <span className="text-[11px] text-[var(--text-tertiary)]">
                  Turns it on
                </span>
              )}
            </button>
          )
        })}
      </div>

      {/* Helper note (or C26b notice when days already match) */}
      <p className="mt-3 text-[12px] text-[var(--text-tertiary)]">
        {allSelectedAlreadyMatch
          ? 'Selected days already match these hours.'
          : 'Replaces the hours on the days you pick.'}
      </p>

      <div className="mt-3 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="h-[33px] cursor-pointer rounded-[8px] border border-[var(--border-default)] bg-white px-3 text-[13px] font-medium text-[var(--text-primary)] hover:bg-[var(--surface-base)]"
        >
          Cancel
        </button>
        <button
          type="button"
          disabled={selectedDays.length === 0 || allSelectedAlreadyMatch}
          style={
            selectedDays.length > 0 && !allSelectedAlreadyMatch
              ? { backgroundColor: 'var(--booking-accent)' }
              : undefined
          }
          onClick={() => onApply(selectedDays)}
          className="h-[33px] cursor-pointer rounded-[8px] px-3 text-[13px] font-medium text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:bg-[var(--action-disabled-bg)] disabled:text-[var(--action-disabled-text)]"
        >
          Copy to {selectedDays.length} {selectedDays.length === 1 ? 'day' : 'days'}
        </button>
      </div>
    </div>
  )
}
