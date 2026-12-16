import { useRef } from 'react'
import { Warning } from '@phosphor-icons/react'

/**
 * 6-digit OTP input matching Figma 3e — OTP Verification (1:1636).
 * Controlled directly by react-hook-form Controller (`value` + `onChange`) — no internal form state.
 */
export function OtpInput({ value = '', onChange, error, length = 6 }) {
  const inputRefs = useRef([])
  const digits = Array.from({ length }, (_, idx) => value[idx] || '')

  const updateDigit = (index, rawChar) => {
    // Allow only single numeric digit per box
    const digit = rawChar.replace(/\D/g, '').slice(-1)
    const next = [...digits]
    next[index] = digit
    onChange(next.join(''))

    // Auto-advance focus when a digit is entered
    if (digit && index < length - 1) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index, event) => {
    if (event.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    } else if (event.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus()
    } else if (event.key === 'ArrowRight' && index < length - 1) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handlePaste = (event) => {
    event.preventDefault()
    const pasted = event.clipboardData
      .getData('text')
      .replace(/\D/g, '')
      .slice(0, length)
    if (!pasted) return
    onChange(pasted)
    const focusIdx = Math.min(pasted.length, length - 1)
    inputRefs.current[focusIdx]?.focus()
  }

  const borderClass = error
    ? 'border-[1.5px] border-[var(--color-error)] focus:border-[var(--color-error)]'
    : 'border border-[var(--border-default)] focus:border-[var(--action-primary-dark)]'

  return (
    <div className="flex w-full flex-col gap-2">
      <div className="flex w-full items-center justify-between gap-2">
        {digits.map((digit, index) => (
          <input
            key={index}
            ref={(el) => {
              inputRefs.current[index] = el
            }}
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={1}
            value={digit}
            aria-label={`Verification code digit ${index + 1}`}
            onChange={(e) => updateDigit(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={handlePaste}
            className={`size-12 rounded-[8px] bg-[var(--surface-raised)] text-center text-[20px] font-semibold text-[var(--text-primary)] outline-none transition sm:size-[56px] ${borderClass}`}
          />
        ))}
      </div>

      {error && (
        <div className="flex items-center gap-[6px]" role="alert">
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
    </div>
  )
}
