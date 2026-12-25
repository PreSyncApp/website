// The app's own colour rules (src/lib/tile.ts in PreSync), so a logo recoloured here looks as it does there.
export type Style = 'solid' | 'dark' | 'light' | 'gradient'

function luminance(hex: string): number {
  const c = (i: number) => { const v = parseInt(hex.slice(i, i + 2), 16) / 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 }
  return 0.2126 * c(1) + 0.7152 * c(3) + 0.0722 * c(5)
}

/** Background and glyph colour of a recoloured logo. */
export function tile(hex: string, style: Style): [string, string] {
  const l = luminance(hex)
  if (style === 'dark') return ['#0E0F12', l < 0.05 ? '#FFFFFF' : hex]
  if (style === 'light') return ['#F5F5F7', l > 0.7 ? '#101114' : hex]
  return [hex, l > 0.5 ? '#101114' : '#FFFFFF']
}

/** The more readable text colour on a filled background. The app turns dark later (0.36), which is hard to read on Midnight and Ocean. */
export const inkOn = (hex: string) => (luminance(hex) > 0.19 ? '#101114' : '#FFFFFF')

/** Second stop of a gradient: a deeper, slightly shifted version of the same colour. */
export function deepen(hex: string): string {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min, l = (max + min) / 2
  const h = 60 * (d === 0 ? 0 : max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4)
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1))
  const L = Math.max(0.08, l * 0.62), H = (h + 338) % 360, C = (1 - Math.abs(2 * L - 1)) * s
  const f = (n: number) => { const k = (n + H / 30) % 12; return Math.round(255 * (L - (C / 2) * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0') }
  return `#${f(0)}${f(8)}${f(4)}`.toUpperCase()
}

export const clock = (ms: number) => {
  const s = Math.max(0, Math.floor(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = String(s % 60).padStart(2, '0')
  return h ? `${h}:${String(m).padStart(2, '0')}:${x}` : `${m}:${x}`
}
