import { useEffect } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'
import {
  Check,
  CreditCard,
  Image as ImageIcon,
  LinkSimple,
} from '@phosphor-icons/react'

import { useAuthFlow } from '../../context/useAuthFlow'
import { websiteCustomizeSchema } from '../../schemas/authSchemas'
import {
  ACCENT_THEMES,
  FONT_FAMILIES,
  ensurePreviewFontsLoaded,
} from '../../constants/websiteTheme'
import { CreatorSitePreview } from '../../components/auth/CreatorSitePreview'

const COLOR_SWATCHES = [
  { id: 'purple', label: 'Purple', hex: ACCENT_THEMES.purple.hex },
  { id: 'charcoal', label: 'Charcoal', hex: ACCENT_THEMES.charcoal.hex },
  { id: 'orange', label: 'Orange', hex: ACCENT_THEMES.orange.hex },
  { id: 'red', label: 'Red', hex: ACCENT_THEMES.red.hex },
]

const FONT_OPTIONS = [
  { id: 'Geist', label: 'Geist', css: FONT_FAMILIES.Geist },
  { id: 'Figtree', label: 'Figtree', css: FONT_FAMILIES.Figtree },
  { id: 'DM Sans', label: 'DM Sans', css: FONT_FAMILIES['DM Sans'] },
  { id: 'Urbanist', label: 'Urbanist', css: FONT_FAMILIES.Urbanist },
]

const VALUE_PROPS = [
  { icon: ImageIcon, text: 'Post exclusive content for your subscribers' },
  { icon: CreditCard, text: 'Sell memberships & one-off unlocks' },
  { icon: LinkSimple, text: 'Replace every other bio link with this one' },
]

/**
 * 3g — Your Website (Preview + Customize) — New (1:1909).
 * Uses react-hook-form + zodResolver for accentColor and fontFamily customization.
 * Both bottom action buttons save the chosen look and redirect to the Bookings page (/bookings).
 */
export function WebsitePreviewPage() {
  const navigate = useNavigate()
  const { flowData, updateFlowData } = useAuthFlow()

  useEffect(() => {
    ensurePreviewFontsLoaded()
  }, [])

  const { control, setValue, handleSubmit } = useForm({
    resolver: zodResolver(websiteCustomizeSchema),
    defaultValues: {
      accentColor: flowData.websiteLook?.accentColor || 'purple',
      fontFamily: flowData.websiteLook?.fontFamily || 'Geist',
    },
  })

  const accentColor = useWatch({ control, name: 'accentColor' })
  const fontFamily = useWatch({ control, name: 'fontFamily' })

  const displayName =
    flowData.profile.firstName && flowData.profile.lastName
      ? `${flowData.profile.firstName} ${flowData.profile.lastName}`
      : 'Aanya Kapoor'
  const username = flowData.profile.username || 'aanya'

  const handleGoToBookings = (values) => {
    updateFlowData({ websiteLook: values })
    navigate('/bookings')
  }

  return (
    <div className="min-h-screen w-full bg-[#fafaf9] px-4 py-8 text-[var(--text-primary)] sm:px-8 lg:px-12 lg:py-10">
      <div className="mx-auto flex max-w-[1344px] flex-col gap-[32px]">
        {/* Page Heading (1:1910 - 1:1911) */}
        <header className="text-center">
          <h1 className="text-[28px] font-bold tracking-tight text-[var(--text-primary)] sm:text-[32px]">
            Here’s your website
          </h1>
          <p className="mt-1.5 text-[15px] text-[var(--text-secondary)]">
            Preview and customize the look — you can always change this later.
          </p>
        </header>

        {/* Main 2-Column Grid: 800px Browser Preview + 512px Customize Panel */}
        <form
          onSubmit={handleSubmit(handleGoToBookings)}
          className="grid grid-cols-1 items-start gap-[24px] lg:grid-cols-[1fr_440px] xl:grid-cols-[1fr_512px]"
        >
          {/* Left Column: Live Browser Preview + Bottom Two Action Buttons (1:2492) */}
          <div className="flex min-w-0 flex-col gap-[24px]">
            <CreatorSitePreview
              username={username}
              displayName={displayName}
              avatarUrl={flowData.profile.avatarUrl}
              accentColor={accentColor}
              fontFamily={fontFamily}
            />

            {/* Bottom Two Buttons (1:2492) — both redirect to /bookings */}
            <div className="grid max-w-[512px] grid-cols-1 gap-[17px] sm:grid-cols-[1.28fr_1fr]">
              <button
                type="submit"
                style={{
                  backgroundColor:
                    ACCENT_THEMES[accentColor]?.hex || ACCENT_THEMES.purple.hex,
                }}
                className="flex h-[56px] cursor-pointer items-center justify-center rounded-[12px] px-6 text-[16px] font-semibold text-white transition hover:opacity-90 active:scale-[0.99] sm:h-[64px]"
              >
                Continue to Bookings
              </button>

              <button
                type="button"
                onClick={handleSubmit(handleGoToBookings)}
                className="flex h-[56px] cursor-pointer items-center justify-center rounded-[12px] border border-[var(--border-default)] bg-white px-6 text-[16px] font-semibold text-[var(--text-primary)] transition hover:bg-[var(--surface-base)] active:scale-[0.99] sm:h-[64px]"
              >
                Customize later
              </button>
            </div>
          </div>

          {/* Right Column: Customize Panel (1:2457) + Value Props Card (1:2495) */}
          <aside className="flex flex-col gap-[16px]">
            {/* Customize Panel */}
            <section className="flex flex-col gap-[24px] rounded-[20px] border border-[var(--border-default)] bg-white p-[29px] shadow-[0px_4px_16px_0px_#0000000a]">
              <div>
                <h2 className="text-[20px] font-semibold text-[var(--text-primary)]">
                  Make it yours
                </h2>
                <p className="mt-1.5 text-[14px] text-[var(--text-secondary)]">
                  Pick a look for your site. You can change this anytime.
                </p>
              </div>

              {/* Color Swatches (1:2460) */}
              <div className="flex flex-col gap-3">
                <span className="text-[14px] font-semibold text-[var(--text-primary)]">
                  Color
                </span>
                <div className="flex flex-wrap items-start gap-[16px]">
                  {COLOR_SWATCHES.map((swatch) => {
                    const selected = accentColor === swatch.id
                    return (
                      <button
                        key={swatch.id}
                        type="button"
                        onClick={() =>
                          setValue('accentColor', swatch.id, {
                            shouldDirty: true,
                          })
                        }
                        className="flex cursor-pointer flex-col items-center gap-[6px]"
                      >
                        <span
                          style={{ backgroundColor: swatch.hex }}
                          className={`flex size-[48px] items-center justify-center rounded-[12px] text-white transition ${
                            selected
                              ? 'ring-2 ring-[var(--action-primary-dark)] ring-offset-2'
                              : 'hover:opacity-90'
                          }`}
                        >
                          {selected && <Check size={18} weight="bold" />}
                        </span>
                        <span
                          className={`text-[12px] ${
                            selected
                              ? 'font-semibold text-[var(--text-primary)]'
                              : 'font-normal text-[var(--text-secondary)]'
                          }`}
                        >
                          {swatch.label}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Font Selector (1:2478) */}
              <div className="flex flex-col gap-3">
                <span className="text-[14px] font-semibold text-[var(--text-primary)]">
                  Font
                </span>
                <div className="flex flex-col gap-[10px]">
                  {FONT_OPTIONS.map((font) => {
                    const selected = fontFamily === font.id
                    return (
                      <button
                        key={font.id}
                        type="button"
                        onClick={() =>
                          setValue('fontFamily', font.id, {
                            shouldDirty: true,
                          })
                        }
                        style={{ fontFamily: font.css }}
                        className={`flex h-[46px] w-full cursor-pointer items-center justify-between rounded-[10px] border px-[15px] text-left transition ${
                          selected
                            ? 'border-[var(--action-primary-dark)] bg-[var(--surface-base)]'
                            : 'border-[var(--border-default)] bg-white hover:bg-[var(--action-secondary)]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-[18px] font-semibold text-[var(--text-primary)]">
                            Aa
                          </span>
                          <span className="text-[14px] font-medium text-[var(--text-primary)]">
                            {font.label}
                          </span>
                        </div>
                        {selected && (
                          <Check
                            size={16}
                            weight="bold"
                            className="text-[var(--action-primary-dark)]"
                          />
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>
            </section>

            {/* Value Props Card (1:2495) */}
            <section className="flex flex-col gap-[24px] rounded-[20px] border border-[var(--border-default)] bg-white p-[29px] shadow-[0px_4px_16px_0px_#0000000a]">
              {VALUE_PROPS.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.text}
                    className="flex items-center gap-[12px] text-[14px] text-[var(--text-primary)]"
                  >
                    <Icon
                      size={19}
                      className="shrink-0 text-[var(--text-secondary)]"
                    />
                    <span>{item.text}</span>
                  </div>
                )
              })}
            </section>
          </aside>
        </form>
      </div>
    </div>
  )
}
