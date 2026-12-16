/**
 * Primary and secondary action buttons matching Figma Button (1:141) and Social Buttons.
 *
 * Variants:
 * - "dark": #18171d active, #e5e5e8 disabled (used on 3a, 3b, 3c, 3e, Crop Modal)
 * - "brand": #592eff active, #e5e5e8 disabled (used on 3f Profile Completion)
 * - "social": #fafaf8 outlined pill-ish button (used for Google / Apple sign-in)
 */
export function Button({
  children,
  variant = 'dark',
  type = 'button',
  disabled = false,
  className = '',
  ...props
}) {
  if (variant === 'social') {
    return (
      <button
        type={type}
        disabled={disabled}
        className={`flex h-[40px] w-full cursor-pointer items-center justify-center gap-[10px] rounded-[12px] border border-[var(--border-default)] bg-[var(--action-secondary)] px-6 py-2 text-[16px] font-semibold leading-[24px] text-[var(--text-primary)] transition hover:bg-[#f2f1ed] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
        {...props}
      >
        {children}
      </button>
    )
  }

  const activeStyle =
    variant === 'brand'
      ? 'bg-[var(--action-primary-brand)] text-[var(--text-inverse)] hover:bg-[#4920eb]'
      : 'bg-[var(--action-primary-dark)] text-[var(--text-inverse)] hover:bg-[#2a2933]'

  const stateStyle = disabled
    ? 'bg-[var(--action-disabled-bg)] text-[var(--action-disabled-text)] cursor-not-allowed'
    : `${activeStyle} cursor-pointer active:scale-[0.99]`

  return (
    <button
      type={type}
      disabled={disabled}
      className={`flex h-[48px] w-full items-center justify-center rounded-[8px] px-6 py-2 text-[16px] font-semibold leading-[24px] transition ${stateStyle} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
