import { useState } from 'react'
import { useFieldArray, useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Check,
  Globe,
  Plus,
  Shield,
  X,
} from '@phosphor-icons/react'

import { DEFAULT_AVAILABILITY } from '../../context/bookingsDefaults'
import { useBookings } from '../../context/useBookings'
import { availabilitySchema } from '../../schemas/bookingsSchemas'
import { DashboardLayout } from '../../components/bookings/DashboardLayout'
import { CopyHoursPopover } from '../../components/bookings/CopyHoursPopover'
import { AddTimeOffModal } from '../../components/bookings/AddTimeOffModal'
import { UnsavedChangesModal } from '../../components/bookings/UnsavedChangesModal'

const TIME_OPTIONS = [
  '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM',
  '6:00 PM', '7:00 PM', '8:00 PM', '9:00 PM', '10:00 PM',
]

/**
 * C5 / C25 / C26 / C27 / C40 / C41 / C42 — Calls: Availability & pricing · Availability tab.
 * Weekly hours, Timezone, and Booking rules are managed via react-hook-form + zodResolver.
 * `formState.isDirty` guards navigation with the Unsaved Changes Modal (C41/C42).
 */
export function AvailabilityPage() {
  const navigate = useNavigate()
  const {
    availability,
    timeOffList,
    saveAvailability,
    addTimeOff,
    removeTimeOff,
  } = useBookings()

  const {
    register,
    control,
    setValue,
    handleSubmit,
    reset,
    formState: { isDirty },
  } = useForm({
    resolver: zodResolver(availabilitySchema),
    defaultValues: availability,
  })

  const { fields: dayFields, update: updateDay } = useFieldArray({
    control,
    name: 'days',
  })

  const watchedDays = useWatch({ control, name: 'days' })

  // C25 inline "+ Add hours" editor state ({ dayIndex, start, end })
  const [inlineAdd, setInlineAdd] = useState(null)
  // C26 "Copy hours" popover dayIndex
  const [copyPopoverIdx, setCopyPopoverIdx] = useState(null)
  // C27 "Add time off" modal visibility
  const [isTimeOffOpen, setIsTimeOffOpen] = useState(false)
  // C40 saving button visual state
  const [isSaving, setIsSaving] = useState(false)
  // C41 / C42 pending destination when user tries to leave with unsaved changes
  const [pendingNavPath, setPendingNavPath] = useState(null)

  const handleSaveSubmit = (values) => {
    setIsSaving(true)
    setTimeout(() => {
      saveAvailability(values)
      reset(values)
      setIsSaving(false)
    }, 350)
  }

  const handleAttemptNavigate = (targetPath) => {
    if (isDirty) {
      setPendingNavPath(targetPath)
      return
    }
    navigate(targetPath)
  }

  const handleToggleDay = (index) => {
    const current = watchedDays[index]
    const nextEnabled = !current.enabled
    const nextBlocks =
      nextEnabled && current.blocks.length === 0
        ? [{ id: `${current.day}-${Date.now()}`, start: '10:00 AM', end: '1:00 PM' }]
        : current.blocks

    updateDay(index, {
      ...current,
      enabled: nextEnabled,
      blocks: nextBlocks,
    })
  }

  const handleRemoveBlock = (dayIndex, blockId) => {
    const current = watchedDays[dayIndex]
    const nextBlocks = current.blocks.filter((b) => b.id !== blockId)
    updateDay(dayIndex, {
      ...current,
      enabled: nextBlocks.length > 0 ? current.enabled : false,
      blocks: nextBlocks,
    })
  }

  const handleConfirmInlineAdd = () => {
    if (!inlineAdd) return
    const current = watchedDays[inlineAdd.dayIndex]
    const newBlock = {
      id: `${current.day}-${Date.now()}`,
      start: inlineAdd.start,
      end: inlineAdd.end,
    }
    updateDay(inlineAdd.dayIndex, {
      ...current,
      enabled: true,
      blocks: [...current.blocks, newBlock],
    })
    setInlineAdd(null)
  }

  const handleApplyCopyHours = (sourceIndex, targetDayNames) => {
    const sourceDay = watchedDays[sourceIndex]
    targetDayNames.forEach((dayName) => {
      const targetIdx = watchedDays.findIndex((d) => d.day === dayName)
      if (targetIdx === -1) return
      updateDay(targetIdx, {
        ...watchedDays[targetIdx],
        enabled: sourceDay.enabled,
        blocks: sourceDay.blocks.map((b, i) => ({
          ...b,
          id: `${dayName}-${Date.now()}-${i}`,
        })),
      })
    })
    setCopyPopoverIdx(null)
  }

  const handleResetRecommended = () => {
    setValue('rules', DEFAULT_AVAILABILITY.rules, { shouldDirty: true })
  }

  return (
    <DashboardLayout
      showFloatingLink
      onNavigateGuard={handleAttemptNavigate}
    >
      <form
        onSubmit={handleSubmit(handleSaveSubmit)}
        className="flex flex-col gap-[24px]"
      >
        {/* Back Row (3:6583) */}
        <div>
          <button
            type="button"
            onClick={() => handleAttemptNavigate('/bookings')}
            className="flex cursor-pointer items-center gap-1.5 text-[14px] font-semibold text-[var(--text-primary)] transition hover:opacity-75"
          >
            <ArrowLeft size={14} />
            <span>Calls</span>
          </button>
        </div>

        {/* Header Row (3:6586) */}
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-[26px] font-bold tracking-tight text-[var(--text-primary)]">
              Manage availability
            </h1>
            <p className="mt-1 text-[14px] text-[var(--text-secondary)]">
              Set when fans and brands can book video or voice calls.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Timezone Select */}
            <div className="relative flex h-[39px] items-center rounded-[10px] border border-[var(--border-default)] bg-white px-3">
              <Globe size={14} className="mr-2 shrink-0 text-[var(--text-secondary)]" />
              <select
                aria-label="Timezone"
                className="cursor-pointer bg-transparent pr-2 text-[13px] font-medium text-[var(--text-primary)] outline-none"
                {...register('timezone')}
              >
                <option value="Asia/Kolkata (IST)">Asia/Kolkata (IST)</option>
                <option value="America/New_York (EST)">America/New_York (EST)</option>
                <option value="Europe/London (GMT)">Europe/London (GMT)</option>
                <option value="Asia/Singapore (SGT)">Asia/Singapore (SGT)</option>
              </select>
            </div>

            {/* Save Changes Button (C40 Saving state) */}
            <button
              type="submit"
              disabled={!isDirty || isSaving}
              style={
                isDirty && !isSaving
                  ? { backgroundColor: 'var(--booking-accent)' }
                  : undefined
              }
              className="h-[40px] cursor-pointer rounded-[10px] px-[18px] text-[14px] font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:bg-[var(--action-disabled-bg)] disabled:text-[var(--action-disabled-text)]"
            >
              {isSaving ? 'Saving…' : 'Save changes'}
            </button>
          </div>
        </header>

        {/* Main 2-Column Body (716px Left + 360px Right) */}
        <div className="grid grid-cols-1 items-start gap-[24px] xl:grid-cols-[1fr_360px]">
          {/* Left Card: Weekly hours */}
          <section className="rounded-[16px] border border-[var(--border-default)] bg-white p-[25px]">
            <h2 className="text-[17px] font-semibold text-[var(--text-primary)]">
              Weekly hours
            </h2>
            <p className="mt-1 text-[13px] leading-relaxed text-[var(--text-secondary)]">
              Set your default weekly calling hours. Fans and brands only see open slots inside these windows.
            </p>

            {/* 7 Day Rows */}
            <div className="mt-5 divide-y divide-[var(--border-subtle)]">
              {dayFields.map((field, index) => {
                const dayState = watchedDays?.[index] || field
                const isEditingInline = inlineAdd?.dayIndex === index
                const usedStarts = new Set(dayState.blocks.map((b) => b.start))

                return (
                  <div
                    key={field.id}
                    className="relative flex flex-col gap-3 py-3.5 sm:flex-row sm:items-start sm:justify-between"
                  >
                    <div className="flex items-start gap-3 sm:w-[140px] sm:pt-1.5">
                      <button
                        type="button"
                        onClick={() => handleToggleDay(index)}
                        aria-label={`Toggle ${dayState.day}`}
                        style={
                          dayState.enabled
                            ? {
                                backgroundColor: 'var(--booking-accent)',
                                borderColor: 'var(--booking-accent)',
                              }
                            : undefined
                        }
                        className={`flex size-[20px] shrink-0 cursor-pointer items-center justify-center rounded-[5px] border transition ${
                          dayState.enabled
                            ? 'text-white'
                            : 'border-[var(--border-default)] bg-white'
                        }`}
                      >
                        {dayState.enabled && <Check size={13} weight="bold" />}
                      </button>
                      <span className="text-[14px] font-medium text-[var(--text-primary)]">
                        {dayState.day}
                      </span>
                    </div>

                    {/* Time Blocks + C25 Inline Editor */}
                    <div className="flex flex-1 flex-col gap-2">
                      {!dayState.enabled ? (
                        <span className="py-1 text-[13px] text-[var(--text-tertiary)]">
                          Unavailable
                        </span>
                      ) : (
                        <div className="flex flex-wrap items-center gap-2">
                          {dayState.blocks.map((block) => (
                            <div
                              key={block.id}
                              className="inline-flex h-[33px] items-center gap-2 rounded-[8px] border border-[var(--border-default)] bg-[var(--surface-base)] px-3 text-[13px] font-medium text-[var(--text-primary)]"
                            >
                              <span>
                                {block.start} – {block.end}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleRemoveBlock(index, block.id)}
                                aria-label={`Remove ${block.start} to ${block.end}`}
                                className="cursor-pointer text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                              >
                                <X size={12} />
                              </button>
                            </div>
                          ))}

                          <button
                            type="button"
                            onClick={() =>
                              setInlineAdd({
                                dayIndex: index,
                                start: '7:00 PM',
                                end: '9:00 PM',
                              })
                            }
                            aria-label={`Add hours on ${dayState.day}`}
                            className="flex size-[30px] cursor-pointer items-center justify-center rounded-[8px] border border-[var(--border-default)] bg-white text-[var(--text-primary)] transition hover:bg-[var(--surface-base)]"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      )}

                      {/* C25 Inline Edit Row */}
                      {isEditingInline && (
                        <div className="flex flex-wrap items-center gap-2 rounded-[10px] border border-[var(--border-default)] bg-[var(--action-secondary)] p-2">
                          <select
                            aria-label="Start time"
                            value={inlineAdd.start}
                            onChange={(e) =>
                              setInlineAdd((prev) => ({
                                ...prev,
                                start: e.target.value,
                              }))
                            }
                            className="h-[34px] cursor-pointer rounded-[8px] border border-[var(--border-default)] bg-white px-2.5 text-[13px] text-[var(--text-primary)] outline-none"
                          >
                            {TIME_OPTIONS.map((t) => (
                              <option
                                key={t}
                                value={t}
                                disabled={usedStarts.has(t)}
                              >
                                {usedStarts.has(t) ? `${t} (In use)` : t}
                              </option>
                            ))}
                          </select>
                          <span className="text-[var(--text-tertiary)]">–</span>
                          <select
                            aria-label="End time"
                            value={inlineAdd.end}
                            onChange={(e) =>
                              setInlineAdd((prev) => ({
                                ...prev,
                                end: e.target.value,
                              }))
                            }
                            className="h-[34px] cursor-pointer rounded-[8px] border border-[var(--border-default)] bg-white px-2.5 text-[13px] text-[var(--text-primary)] outline-none"
                          >
                            {TIME_OPTIONS.map((t) => (
                              <option key={t} value={t}>
                                {t}
                              </option>
                            ))}
                          </select>

                          <button
                            type="button"
                            onClick={handleConfirmInlineAdd}
                            aria-label="Confirm hours"
                            style={{ backgroundColor: 'var(--booking-accent)' }}
                            className="flex size-[28px] cursor-pointer items-center justify-center rounded-[7px] text-white transition hover:opacity-90"
                          >
                            <Check size={14} weight="bold" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setInlineAdd(null)}
                            aria-label="Cancel adding hours"
                            className="flex size-[28px] cursor-pointer items-center justify-center rounded-[7px] border border-[var(--border-default)] bg-white text-[var(--text-secondary)]"
                          >
                            <X size={13} />
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Copy Action + C26 Popover */}
                    <div className="relative sm:pt-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setCopyPopoverIdx((prev) =>
                            prev === index ? null : index,
                          )
                        }
                        className="cursor-pointer text-[13px] font-medium text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
                      >
                        Copy
                      </button>

                      {copyPopoverIdx === index && (
                        <CopyHoursPopover
                          sourceDay={dayState}
                          allDays={watchedDays}
                          onCancel={() => setCopyPopoverIdx(null)}
                          onApply={(targets) =>
                            handleApplyCopyHours(index, targets)
                          }
                        />
                      )}
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Bottom Approval Note (3:6689) */}
            <div className="mt-5 flex items-start gap-2.5 rounded-[12px] bg-[var(--surface-base)] p-3.5 text-[13px] leading-relaxed text-[var(--text-secondary)]">
              <Shield size={15} className="mt-0.5 shrink-0 text-[var(--text-primary)]" />
              <span>
                Every request needs your approval. Pending requests expire automatically after 48 hours if unanswered.
              </span>
            </div>
          </section>

          {/* Right Column (360px) */}
          <aside className="flex flex-col gap-[16px]">
            {/* Time off & date overrides (3:6693) */}
            <div className="rounded-[16px] border border-[var(--border-default)] bg-white p-[21px]">
              <h3 className="text-[16px] font-semibold text-[var(--text-primary)]">
                Time off &amp; date overrides
              </h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                Block days off or change hours for a specific date.
              </p>

              <div className="mt-3.5 flex flex-col gap-2.5">
                {timeOffList.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-[10px] border border-[var(--border-default)] bg-[var(--surface-base)] px-3 py-2.5"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex min-w-[44px] flex-col items-center">
                        <span className="text-[10px] font-semibold text-[var(--text-tertiary)]">
                          {item.month}
                        </span>
                        <span className="text-[15px] font-bold leading-tight text-[var(--text-primary)]">
                          {item.rangeLabel}
                        </span>
                      </div>
                      <div>
                        <p className="text-[13px] font-semibold text-[var(--text-primary)]">
                          {item.note}
                        </p>
                        <p className="text-[12px] text-[var(--text-secondary)]">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeTimeOff(item.id)}
                      aria-label={`Remove ${item.note}`}
                      className="cursor-pointer p-1 text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                    >
                      <X size={13} />
                    </button>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setIsTimeOffOpen(true)}
                className="mt-3.5 h-[35px] w-full cursor-pointer rounded-[8px] border border-[var(--border-default)] bg-white text-[13px] font-semibold text-[var(--text-primary)] transition hover:bg-[var(--surface-base)]"
              >
                Add time off or override
              </button>
            </div>

            {/* Booking rules (3:6706) */}
            <div className="rounded-[16px] border border-[var(--border-default)] bg-white p-[21px]">
              <h3 className="text-[16px] font-semibold text-[var(--text-primary)]">
                Booking rules
              </h3>
              <p className="mt-1.5 text-[12px] text-[var(--text-secondary)]">
                Recommended settings — most creators keep these.
              </p>

              <div className="mt-4 flex flex-col gap-3.5 text-[13px]">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="rule-buffer"
                    className="text-[var(--text-primary)]"
                  >
                    Break between calls
                  </label>
                  <select
                    id="rule-buffer"
                    className="h-[31px] cursor-pointer rounded-[8px] border border-[var(--border-default)] bg-white px-2.5 text-[13px] font-medium text-[var(--text-primary)] outline-none"
                    {...register('rules.buffer')}
                  >
                    <option value="No break">No break</option>
                    <option value="10 min">10 min</option>
                    <option value="15 min">15 min</option>
                    <option value="30 min">30 min</option>
                  </select>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="rule-notice"
                    className="text-[var(--text-primary)]"
                  >
                    Notice before a booking
                  </label>
                  <select
                    id="rule-notice"
                    className="h-[31px] cursor-pointer rounded-[8px] border border-[var(--border-default)] bg-white px-2.5 text-[13px] font-medium text-[var(--text-primary)] outline-none"
                    {...register('rules.notice')}
                  >
                    <option value="4 hours">4 hours</option>
                    <option value="12 hours">12 hours</option>
                    <option value="24 hours">24 hours</option>
                    <option value="48 hours">48 hours</option>
                  </select>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="rule-window"
                    className="text-[var(--text-primary)]"
                  >
                    Book up to
                  </label>
                  <select
                    id="rule-window"
                    className="h-[31px] cursor-pointer rounded-[8px] border border-[var(--border-default)] bg-white px-2.5 text-[13px] font-medium text-[var(--text-primary)] outline-none"
                    {...register('rules.window')}
                  >
                    <option value="14 days ahead">14 days ahead</option>
                    <option value="30 days ahead">30 days ahead</option>
                    <option value="60 days ahead">60 days ahead</option>
                  </select>
                </div>
              </div>

              <button
                type="button"
                onClick={handleResetRecommended}
                className="mt-4 cursor-pointer text-[12px] font-semibold text-[var(--text-secondary)] underline transition hover:text-[var(--text-primary)]"
              >
                Reset to recommended
              </button>
            </div>

            {/* Barter collaborations (3:6725) */}
            <div className="rounded-[16px] border border-[var(--border-default)] bg-white p-[21px]">
              <h3 className="text-[16px] font-semibold text-[var(--text-primary)]">
                Barter collaborations
              </h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                Whether brands can offer you a product-exchange deal instead of a paid one — based on your Instagram follower count.
              </p>

              <div className="mt-3 flex items-center gap-2 text-[13px] font-medium text-[var(--text-primary)]">
                <span className="size-[8px] shrink-0 rounded-full bg-emerald-500" />
                <span>Available to you — under 10,000 Instagram followers</span>
              </div>

              <p className="mt-2.5 text-[12px] leading-relaxed text-[var(--text-tertiary)]">
                AI never takes a barter call, even if your AI agent is on. You’ll handle those yourself.
              </p>
            </div>
          </aside>
        </div>
      </form>

      {/* C27 Add Time Off Modal (RHF + Zod) */}
      <AddTimeOffModal
        isOpen={isTimeOffOpen}
        existingTimeOff={timeOffList}
        onCancel={() => setIsTimeOffOpen(false)}
        onAdd={(values) => {
          addTimeOff(values)
          setIsTimeOffOpen(false)
        }}
      />

      {/* C41 / C42 Unsaved Changes Modal */}
      <UnsavedChangesModal
        isOpen={Boolean(pendingNavPath)}
        onDiscard={() => {
          const dest = pendingNavPath
          setPendingNavPath(null)
          reset(availability)
          navigate(dest)
        }}
        onSaveAndLeave={() => {
          const dest = pendingNavPath
          setPendingNavPath(null)
          handleSubmit((values) => {
            saveAvailability(values)
            reset(values)
            navigate(dest)
          })()
        }}
        onKeepEditing={() => setPendingNavPath(null)}
      />
    </DashboardLayout>
  )
}
