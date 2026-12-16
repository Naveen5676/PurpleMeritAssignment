import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Check, Wallet, Warning, X } from '@phosphor-icons/react'

import { declineRequestSchema } from '../../schemas/bookingsSchemas'

const DECLINE_REASONS = [
  'I’m not available then',
  'Not something I offer',
  'Fully booked this week',
  'Other',
]

/**
 * C36 — Calls: Decline · Fan (Modal, 560px).
 * Uses react-hook-form + zodResolver for reason chip, optional message (max 300), and checkbox.
 */
export function DeclineRequestModal({ request, onCancel, onConfirmDecline }) {
  const {
    register,
    control,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(declineRequestSchema),
    defaultValues: {
      reason: 'I’m not available then',
      message: '',
      sendBookingLink: true,
    },
    mode: 'onChange',
  })

  const selectedReason = useWatch({ control, name: 'reason' })
  const messageText = useWatch({ control, name: 'message' }) || ''
  const sendBookingLink = useWatch({ control, name: 'sendBookingLink' })

  if (!request) return null

  const firstName = request.name.split(' ')[0]

  const onSubmit = (values) => {
    onConfirmDecline(request.id, values)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="decline-modal-title"
    >
      <div
        className="fixed inset-0 bg-black/30 backdrop-blur-[2px]"
        onClick={onCancel}
      />

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="relative z-10 flex w-full max-w-[560px] flex-col gap-[18px] rounded-[20px] border border-[var(--border-default)] bg-white p-[28px] shadow-[0px_16px_48px_0px_#00000026]"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="decline-modal-title"
              className="text-[20px] font-semibold text-[var(--text-primary)]"
            >
              Decline {firstName}’s request?
            </h2>
            <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
              {request.when} · {request.callType} · {request.duration} · {request.price}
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

        {/* Reason chips */}
        <div className="flex flex-col gap-2">
          <span className="text-[13px] font-semibold text-[var(--text-primary)]">
            Reason
          </span>
          <div className="flex flex-wrap gap-2">
            {DECLINE_REASONS.map((reason) => {
              const active = selectedReason === reason
              return (
                <button
                  key={reason}
                  type="button"
                  onClick={() =>
                    setValue('reason', reason, {
                      shouldValidate: true,
                      shouldDirty: true,
                    })
                  }
                  style={
                    active
                      ? {
                          backgroundColor: 'var(--booking-accent)',
                          borderColor: 'var(--booking-accent)',
                        }
                      : undefined
                  }
                  className={`cursor-pointer rounded-full border px-3 py-1.5 text-[13px] font-medium transition ${
                    active
                      ? 'text-white'
                      : 'border-[var(--border-default)] bg-white text-[var(--text-primary)] hover:bg-[var(--surface-base)]'
                  }`}
                >
                  {reason}
                </button>
              )
            })}
          </div>
          {errors.reason && (
            <p className="flex items-center gap-1 text-[12px] text-[var(--color-error)]">
              <Warning size={14} weight="fill" />
              {errors.reason.message}
            </p>
          )}
        </div>

        {/* Optional note to fan */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-1.5 text-[13px]">
            <label
              htmlFor="decline-message"
              className="font-semibold text-[var(--text-primary)]"
            >
              Message for {firstName}
            </label>
            <span className="text-[var(--text-tertiary)]">(optional)</span>
          </div>
          <p className="text-[12px] text-[var(--text-secondary)]">
            {firstName} will see this. A short note on why helps keep fans coming back.
          </p>
          <div
            className={`mt-1 rounded-[10px] border p-3 transition ${
              errors.message
                ? 'border-[var(--color-error)]'
                : 'border-[var(--border-default)] focus-within:border-[var(--action-primary-dark)]'
            }`}
          >
            <textarea
              id="decline-message"
              rows={3}
              placeholder={`e.g. “So sorry ${firstName}, I’m travelling that day — feel free to pick another slot!”`}
              className="w-full resize-none bg-transparent text-[13px] leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] outline-none"
              {...register('message')}
            />
            <div className="flex justify-end text-[11px] text-[var(--text-tertiary)]">
              <span
                className={
                  messageText.length > 300 ? 'text-[var(--color-error)]' : ''
                }
              >
                {messageText.length} / 300
              </span>
            </div>
          </div>
          {errors.message && (
            <p className="flex items-center gap-1 text-[12px] text-[var(--color-error)]">
              <Warning size={14} weight="fill" />
              {errors.message.message}
            </p>
          )}
        </div>

        {/* Send booking link checkbox */}
        <label className="flex cursor-pointer items-start gap-2.5">
          <input
            type="checkbox"
            className="sr-only"
            {...register('sendBookingLink')}
          />
          <span
            style={
              sendBookingLink
                ? {
                    backgroundColor: 'var(--booking-accent)',
                    borderColor: 'var(--booking-accent)',
                  }
                : undefined
            }
            className={`mt-0.5 flex size-[18px] shrink-0 items-center justify-center rounded-[5px] border transition ${
              sendBookingLink
                ? 'text-white'
                : 'border-[var(--border-default)] bg-white'
            }`}
          >
            {sendBookingLink && <Check size={12} weight="bold" />}
          </span>
          <span className="flex flex-col">
            <span className="text-[13px] font-medium text-[var(--text-primary)]">
              Send my booking link so {firstName} can pick another time
            </span>
            <span className="text-[12px] text-[var(--text-secondary)]">
              They’ll see your open times for the next 30 days.
            </span>
          </span>
        </label>

        {/* Refund info box */}
        <div className="flex items-center gap-2 rounded-[10px] bg-[var(--surface-base)] px-3 py-2.5 text-[13px] text-[var(--text-primary)]">
          <Wallet size={15} className="shrink-0 text-[var(--text-secondary)]" />
          <span>{firstName} gets her {request.price} back automatically</span>
        </div>

        {/* Footer actions */}
        <div className="flex items-center justify-end gap-2.5 pt-1">
          <button
            type="button"
            onClick={onCancel}
            className="h-[40px] cursor-pointer rounded-[8px] border border-[var(--border-default)] bg-white px-[19px] text-[14px] font-semibold text-[var(--text-primary)] transition hover:bg-[var(--surface-base)]"
          >
            Cancel
          </button>
          <button
            type="submit"
            style={{ backgroundColor: 'var(--booking-accent)' }}
            className="h-[40px] cursor-pointer rounded-[8px] px-[18px] text-[14px] font-semibold text-white transition hover:opacity-90"
          >
            Decline request
          </button>
        </div>
      </form>
    </div>
  )
}
