import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Calendar, CaretLeft, CaretRight, Warning, X } from '@phosphor-icons/react'

import { timeOffSchema } from '../../schemas/bookingsSchemas'

const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']
// October 2026 begins on Thursday (3 leading blanks in Mo-Su grid)
const OCTOBER_DAYS = [
  null, null, null, 1, 2, 3, 4,
  5, 6, 7, 8, 9, 10, 11,
  12, 13, 14, 15, 16, 17, 18,
  19, 20, 21, 22, 23, 24, 25,
  26, 27, 28, 29, 30, 31, null,
]

const WEEKDAY_NAMES_OCT_2026 = ['Thu', 'Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed']
const formatOctDate = (day) => {
  const wd = WEEKDAY_NAMES_OCT_2026[(day - 1) % 7]
  return `${wd}, Oct ${day}`
}

/**
 * C27 — Availability: Add unavailable days (Modal, 560px).
 * Uses react-hook-form + zodResolver for date range (startDay, endDay) and optional note.
 */
export function AddTimeOffModal({ isOpen, existingTimeOff, onCancel, onAdd }) {
  const {
    register,
    control,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(timeOffSchema),
    defaultValues: {
      startDay: 20,
      endDay: 22,
      note: '',
    },
    mode: 'onChange',
  })

  const startDay = useWatch({ control, name: 'startDay' })
  const endDay = useWatch({ control, name: 'endDay' })

  if (!isOpen) return null

  const isDayAlreadyOff = (day) =>
    existingTimeOff.some((item) => day >= item.startDay && day <= item.endDay)

  const handleDayClick = (day) => {
    if (!day) return
    // If a range is already chosen or clicked day is before start, start a new single-day range
    if (startDay !== endDay || day < startDay) {
      setValue('startDay', day, { shouldValidate: true, shouldDirty: true })
      setValue('endDay', day, { shouldValidate: true, shouldDirty: true })
      return
    }
    setValue('endDay', day, { shouldValidate: true, shouldDirty: true })
  }

  const dayCount =
    startDay && endDay && endDay >= startDay ? endDay - startDay + 1 : 0

  const summaryText =
    startDay === endDay
      ? `${formatOctDate(startDay)} · 1 day off`
      : `${formatOctDate(startDay)} – ${formatOctDate(endDay)} · ${dayCount} days off`

  // Show Figma's "Affected calls" preview banner when range overlaps Oct 20-22 or Oct 7/10
  const hasAffectedCalls =
    (startDay <= 22 && endDay >= 20) ||
    (startDay <= 7 && endDay >= 7) ||
    (startDay <= 10 && endDay >= 10)

  const onSubmit = (values) => {
    onAdd(values)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="timeoff-modal-title"
    >
      <div
        className="fixed inset-0 bg-black/30 backdrop-blur-[2px]"
        onClick={onCancel}
      />

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="relative z-10 flex max-h-[92vh] w-full max-w-[560px] flex-col gap-[16px] overflow-y-auto rounded-[20px] border border-[var(--border-default)] bg-white p-[28px] shadow-[0px_16px_48px_0px_#00000026]"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="timeoff-modal-title"
              className="text-[20px] font-semibold text-[var(--text-primary)]"
            >
              Add time off
            </h2>
            <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
              Block days off, or change your hours on specific dates.
            </p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close modal"
            className="cursor-pointer rounded-lg p-1 text-[var(--text-secondary)] hover:bg-[var(--surface-base)]"
          >
            <X size={18} />
          </button>
        </div>

        {/* October 2026 Calendar Grid */}
        <div className="rounded-[12px] border border-[var(--border-default)] p-[17px]">
          <div className="flex items-center justify-between">
            <button
              type="button"
              aria-label="Previous month"
              className="cursor-pointer rounded p-1 text-[var(--text-secondary)] hover:bg-[var(--surface-base)]"
            >
              <CaretLeft size={14} />
            </button>
            <span className="text-[14px] font-semibold text-[var(--text-primary)]">
              October 2026
            </span>
            <button
              type="button"
              aria-label="Next month"
              className="cursor-pointer rounded p-1 text-[var(--text-secondary)] hover:bg-[var(--surface-base)]"
            >
              <CaretRight size={14} />
            </button>
          </div>

          <div className="mt-3 grid grid-cols-7 text-center text-[12px] font-medium text-[var(--text-tertiary)]">
            {WEEKDAYS.map((wd) => (
              <div key={wd} className="py-1">
                {wd}
              </div>
            ))}
          </div>

          <div className="mt-1 grid grid-cols-7 gap-y-1 text-center text-[13px]">
            {OCTOBER_DAYS.map((day, idx) => {
              if (!day) return <div key={`empty-${idx}`} className="h-[36px]" />

              const isSelected = day >= startDay && day <= endDay
              const isEndpoint = day === startDay || day === endDay
              const alreadyOff = isDayAlreadyOff(day)

              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => handleDayClick(day)}
                  style={
                    isEndpoint
                      ? { backgroundColor: 'var(--booking-accent)', color: '#ffffff' }
                      : isSelected
                        ? { backgroundColor: 'var(--booking-accent-soft)' }
                        : undefined
                  }
                  className={`mx-auto flex h-[36px] w-full max-w-[44px] cursor-pointer items-center justify-center rounded-[8px] font-medium transition ${
                    isEndpoint || isSelected
                      ? 'text-[var(--text-primary)]'
                      : alreadyOff
                        ? 'bg-neutral-100 text-[var(--text-tertiary)] line-through'
                        : 'text-[var(--text-primary)] hover:bg-[var(--surface-base)]'
                  }`}
                >
                  {day}
                </button>
              )
            })}
          </div>

          {existingTimeOff.length > 0 && (
            <p className="mt-3 text-[12px] text-[var(--text-tertiary)]">
              Oct {existingTimeOff[0].rangeLabel} is already off ({existingTimeOff[0].note})
            </p>
          )}
        </div>

        {/* Summary pill */}
        <div className="flex items-center gap-2 rounded-[10px] bg-[var(--surface-base)] px-3 py-2.5 text-[13px] font-medium text-[var(--text-primary)]">
          <Calendar size={14} className="shrink-0 text-[var(--text-secondary)]" />
          <span>{summaryText}</span>
        </div>

        {/* Optional Note */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="timeoff-note"
            className="text-[13px] font-medium text-[var(--text-secondary)]"
          >
            Note for yourself (optional)
          </label>
          <input
            id="timeoff-note"
            type="text"
            placeholder="e.g. Goa shoot"
            className="h-[40px] w-full rounded-[8px] border border-[var(--border-default)] px-3 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] outline-none focus:border-[var(--action-primary-dark)]"
            {...register('note')}
          />
          {errors.note && (
            <p className="text-[12px] text-[var(--color-error)]">
              {errors.note.message}
            </p>
          )}
        </div>

        {/* Affected calls warning box matching Figma 3:8304 */}
        {hasAffectedCalls && (
          <div className="flex flex-col gap-2 rounded-[12px] border border-amber-200 bg-amber-50/70 p-4 text-[13px]">
            <div className="flex items-center gap-2 font-semibold text-amber-900">
              <Warning size={15} weight="fill" className="text-amber-600" />
              <span>2 confirmed calls fall on these days</span>
            </div>
            <div className="flex flex-col gap-1 text-[12px] text-[var(--text-primary)]">
              <p>
                <span className="font-semibold">Ananya Rao</span> · Wed, Oct 21 · 6:00 PM · Voice
              </p>
              <p>
                <span className="font-semibold">Mamaearth</span> · Thu, Oct 22 · 2:00 PM · Video
              </p>
            </div>
            <p className="text-[12px] text-[var(--text-secondary)]">
              These calls stay booked. If you can’t make them, cancel or reschedule from Calls.
            </p>
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-end gap-2.5 pt-1">
          <button
            type="button"
            onClick={onCancel}
            className="h-[40px] cursor-pointer rounded-[8px] border border-[var(--border-default)] bg-white px-[19px] text-[14px] font-semibold text-[var(--text-primary)] hover:bg-[var(--surface-base)]"
          >
            Cancel
          </button>
          <button
            type="submit"
            style={{ backgroundColor: 'var(--booking-accent)' }}
            className="h-[40px] cursor-pointer rounded-[8px] px-[18px] text-[14px] font-semibold text-white transition hover:opacity-90"
          >
            Add time off
          </button>
        </div>
      </form>
    </div>
  )
}
