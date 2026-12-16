import { z } from 'zod'

/**
 * Zod validation schemas for Section 01 — Creator Registration & Login.
 * Each schema is paired with react-hook-form via zodResolver (no backend calls).
 */

const MAX_AVATAR_BYTES = 5 * 1024 * 1024 // 5MB limit per Figma 3f Upload Error (1:1680)
const ALLOWED_IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/jpg']

/** 3a (Email mode): validates email format before routing to 3b or 3c */
export const emailEntrySchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Please enter your email address.')
    .email('Please enter a valid email address.'),
})

/** 3a (Phone mode): validates mobile number format before routing to 3e OTP */
export const phoneEntrySchema = z.object({
  phone: z
    .string()
    .trim()
    .min(1, 'Please enter your mobile number.')
    .regex(
      /^\+?[\d\s()-]{8,18}$/,
      'Please enter a valid mobile number (e.g. +91 98765 43210).',
    ),
})

/** 3b (Existing account): requires password entry */
export const loginPasswordSchema = z.object({
  password: z.string().min(1, 'Please enter your password.'),
})

/** 3c (New account): enforces 8+ chars with letters, numbers, and symbols */
export const createPasswordSchema = z.object({
  password: z
    .string()
    .min(8, 'Use 8+ characters with a mix of letters, numbers & symbols.')
    .regex(/[A-Za-z]/, 'Include at least one letter.')
    .regex(/\d/, 'Include at least one number.')
    .regex(/[^A-Za-z0-9]/, 'Include at least one symbol.'),
})

/** 3e (OTP Verification): requires exactly 6 numeric digits */
export const otpSchema = z.object({
  otp: z
    .string()
    .trim()
    .regex(/^\d{6}$/, 'Please enter the 6-digit verification code.'),
})

/** 3f (Avatar file selection): validates PNG/JPG type and <= 5MB size before creating Blob URL */
export const profilePhotoFileSchema = z
  .custom((file) => file instanceof File, 'Please select a valid image file.')
  .refine(
    (file) => ALLOWED_IMAGE_TYPES.includes(file.type),
    'Invalid file type. Please use a PNG or JPG image.',
  )
  .refine(
    (file) => file.size <= MAX_AVATAR_BYTES,
    'This file is too large. Please use a PNG or JPG under 5MB.',
  )

/** 3f (Profile Completion): validates local Blob avatar URL, file metadata, name, and username */
export const profileSchema = z.object({
  avatarUrl: z.string().optional().default(''),
  avatarName: z.string().optional().default(''),
  avatarFile: z.any().optional(),
  firstName: z.string().trim().min(1, 'First name is required.'),
  lastName: z.string().trim().min(1, 'Last name is required.'),
  username: z
    .string()
    .trim()
    .min(3, 'Username must be at least 3 characters.')
    .regex(
      /^[a-zA-Z0-9._-]+$/,
      'Use only letters, numbers, dots, underscores, or hyphens.',
    ),
})

/** 3g (Your Website Customize Panel): validates selected accent color and font family */
export const websiteCustomizeSchema = z.object({
  accentColor: z.enum(['purple', 'charcoal', 'orange', 'red']),
  fontFamily: z.enum(['Geist', 'Figtree', 'DM Sans', 'Urbanist']),
})
