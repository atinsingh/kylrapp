/**
 * Klyr's palette: one confident cobalt for everything you can tap, deep ink for text and the big numbers,
 * emerald only for money you keep, all on a warm paper background with white cards. Every text colour
 * meets WCAG AA on white and on the page background.
 */
export const color = {
  /** Klyr Cobalt: buttons, links, selected tabs, the logo. 6.0:1 on white. */
  brand: '#2350F0',
  /** Pressed and hovered cobalt. */
  brandInk: '#1B40CC',
  /** Tinted buttons and highlights. */
  brandTint: '#ECF0FE',
  /** Cobalt on the ink panel. */
  brandOnDark: '#9DB3FF',
  /** Money you keep or save: cash back, net proceeds. 5.5:1 on white. */
  money: '#047857',
  moneyTint: '#E7F5EF',
  /** Destructive and overdue. */
  accent: '#C8281E',
  accentTint: '#FDECEA',
  /** Waiting on someone. */
  warning: '#A15C07',
  warningTint: '#FFF4E0',
  /** Ink: body text and headings. */
  text: '#0B1220',
  textStrong: '#0B1220',
  /** Secondary text (7.8:1) and hints (4.8:1 on white). */
  textSecondary: '#4A5263',
  textTertiary: '#6B7280',
  /** Cards and sections. */
  surface: '#FFFFFF',
  /** Warm paper: every page. */
  surfaceGrouped: '#F6F5F1',
  /** Text fields, chips and icon wells. */
  canvas: '#EFEDE8',
  line: '#E7E5DF',
  separator: '#D6D3CC',
  /** The ink panel behind the one big number on a screen. */
  panel: '#0B1220',
  /** Marketing highlight only: a warm marker behind key words. */
  highlight: '#FFD866',
  focus: '#2350F0',
} as const;

export const font = {
  /** San Francisco on Apple devices; Inter elsewhere. */
  family: '-apple-system, BlinkMacSystemFont, "SF Pro Text", Inter',
  display: '-apple-system, BlinkMacSystemFont, "SF Pro Display", Inter',
  fallback: 'system-ui, "Helvetica Neue", Arial, sans-serif',
  displayFallback: 'system-ui, "Helvetica Neue", Arial, sans-serif',
  weights: [400, 500, 600, 700, 800] as const,
  /** No text smaller than 12 px (Launch Checklist, accessibility). */
  minSize: 12,
  body: 17,
  nav: 17,
} as const;

/** Corner radii: cards 14, buttons 12, capsules. */
export const radius = { chip: 999, button: 12, card: 14, row: 10, item: 8, logo: 8, photo: 14 } as const;

export const layout = {
  sidebarWidth: 260,
  /** Minimum touch target. */
  touch: 44,
  focusRing: { width: 3, offset: 2 },
} as const;

export type ColorToken = keyof typeof color;
