import { z } from 'zod'

/**
 * Zod validation schemas for Section 02 — Bookings.
 * All forms use react-hook-form + zodResolver with zero backend calls.
 */

/** C36 — Decline Request Modal schema */
export const declineRequestSchema = z.object({
  reason: z.string().min(1, 'Please select a reason.'),
  message: z
    .string()
    .max(300, 'Message must be 300 characters or fewer.')
    .optional()
    .default(''),
  sendBookingLink: z.boolean().default(true),
})

/** Single availability time block (e.g., 10:00 AM - 1:00 PM) */
const timeBlockSchema = z.object({
  id: z.string(),
  start: z.string().min(1),
  end: z.string().min(1),
})

/** C5 — Weekly Hours & Booking Rules form schema */
export const availabilitySchema = z.object({
  timezone: z.string().min(1),
  days: z.array(
    z.object({
      day: z.string(),
      enabled: z.boolean(),
      blocks: z.array(timeBlockSchema),
    }),
  ),
  rules: z.object({
    buffer: z.string().min(1),
    notice: z.string().min(1),
    window: z.string().min(1),
  }),
})

/** C27 — Add Time Off Modal schema */
export const timeOffSchema = z
  .object({
    startDay: z
      .number({ message: 'Please select a date or range on the calendar.' })
      .min(1, 'Select a valid start day.')
      .max(31),
    endDay: z
      .number({ message: 'Please select an end date.' })
      .min(1)
      .max(31),
    note: z
      .string()
      .max(80, 'Note must be 80 characters or fewer.')
      .optional()
      .default(''),
  })
  .refine((data) => data.endDay >= data.startDay, {
    message: 'End day must be on or after the start day.',
    path: ['endDay'],
  })
