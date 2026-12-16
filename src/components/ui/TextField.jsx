import { useState } from 'react'
import { Eye, EyeSlash, Warning } from '@phosphor-icons/react'

/**
 * Single-line text input matching Figma Textfield (1:96).
 * - Height: 56px, radius: 8px, horizontal padding: 16px
 * - Default border: 1px solid #e2e0e6
 * - Error border: 1.5px solid #db332e + Warning icon & error caption below
 * - Supports react-hook-form `register()` props directly (React 19 ref forwarding).
 */
export function TextField({
  id,
  label,
  labelClassName = 'text-[16px] font-semibold leading-[24px] text-[var(--text-primary)]',
  topRight,
  type = 'text',
  error,
  helperText,
  showPasswordToggle = false,
  className = '',
  ...inputProps
}) {
  // UI-only toggle for masking/unmasking password characters
  const [isPasswordVisible, setIsPasswordVisible] = useState(false)

  const resolvedType = showPasswordToggle
    ? isPasswordVisible
      ? 'text'
      : 'password'
    : type

  const borderClass = error
    ? 'border-[1.5px] border-[var(--color-error)] focus:border-[var(--color-error)]'
    : 'border border-[var(--border-default)] focus:border-[var(--action-primary-dark)]'

  return (
    <div className="flex w-full flex-col gap-[6px]">
      {(label || topRight) && (
        <div className="flex w-full items-center justify-between gap-2">
          {label ? (
            <label htmlFor={id} className={labelClassName}>
              {label}
            </label>
          ) : (
            <span />
          )}
          {topRight}
        </div>
      )}

      <div className="relative w-full">
        <input
          id={id}
          type={resolvedType}
          aria-invalid={Boolean(error)}
          className={`h-[56px] w-full rounded-[8px] bg-[var(--surface-raised)] px-[16px] text-[16px] font-normal leading-[24px] text-[var(--text-input)] placeholder:text-[var(--text-tertiary)] outline-none transition ${
            showPasswordToggle ? 'pr-12' : ''
          } ${borderClass} ${className}`}
          {...inputProps}
        />

        {showPasswordToggle && (
          <button
            type="button"
            onClick={() => setIsPasswordVisible((prev) => !prev)}
            aria-label={isPasswordVisible ? 'Hide password' : 'Show password'}
            className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
          >
            {isPasswordVisible ? <EyeSlash size={20} /> : <Eye size={20} />}
          </button>
        )}
      </div>

      {/* Inline validation error row matching Figma 3a Error (1:2700) */}
      {error && (
        <div className="mt-0.5 flex items-center gap-[6px]" role="alert">
          <Warning
            size={14}
            weight="fill"
            className="shrink-0 text-[var(--color-error)]"
          />
          <p className="font-inter text-[12px] font-normal leading-normal text-[var(--color-error)]">
            {error}
          </p>
        </div>
      )}

      {/* Optional helper text (e.g. password rules on 3c) */}
      {!error && helperText && (
        <p className="mt-1 font-inter text-[12px] font-normal leading-normal text-[var(--text-tertiary)]">
          {helperText}
        </p>
      )}
    </div>
  )
}
