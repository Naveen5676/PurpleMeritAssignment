/**
 * Shared color and typography theme presets selected on 3g (WebsitePreviewPage)
 * and carried forward into the Bookings dashboard routes.
 */
export const ACCENT_THEMES = {
  purple: {
    hex: '#592eff',
    hoverHex: '#4920eb',
    softBg: '#f3efff',
    border: '#dcd3ff',
  },
  charcoal: {
    hex: '#18171d',
    hoverHex: '#2a2933',
    softBg: '#f1f0ec',
    border: '#d8d6df',
  },
  orange: {
    hex: '#ea580c',
    hoverHex: '#c2410c',
    softBg: '#fff3eb',
    border: '#fed7aa',
  },
  red: {
    hex: '#db332e',
    hoverHex: '#b91c1c',
    softBg: '#fef0ef',
    border: '#fecaca',
  },
}

export const FONT_FAMILIES = {
  Geist: '"Geist", ui-sans-serif, system-ui, sans-serif',
  Figtree: '"Figtree", ui-sans-serif, system-ui, sans-serif',
  'DM Sans': '"DM Sans", ui-sans-serif, system-ui, sans-serif',
  Urbanist: '"Urbanist", ui-sans-serif, system-ui, sans-serif',
}

export function getWebsiteTheme(websiteLook) {
  const accent =
    ACCENT_THEMES[websiteLook?.accentColor] || ACCENT_THEMES.purple
  const fontCss =
    FONT_FAMILIES[websiteLook?.fontFamily] || FONT_FAMILIES.Geist
  return { accent, fontCss }
}
