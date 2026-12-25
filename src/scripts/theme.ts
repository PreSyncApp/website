import { inkOn } from '../lib/tile'
type Theme = { id: string; accent: string; accent2: string; bg: string; tint: boolean }

/** Gives the whole page a theme, the way the app applies one (theme.ts in PreSync). */
export function applyTheme(t: Theme) {
  const s = document.documentElement.style
  s.setProperty('--bg', t.bg); s.setProperty('--accent', t.accent); s.setProperty('--accent2', t.accent2)
  s.setProperty('--on-accent', inkOn(t.accent)); s.setProperty('--logo', t.tint ? `color-mix(in srgb, ${t.accent} 72%, #fff)` : '#fff')
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t.bg)
}

/** Runs a change while the new look spreads in a circle from an element. */
export function spread(from: Element, change: () => void) {
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return change()
  const r = from.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  document.startViewTransition(change).ready.then(() => document.documentElement.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] }, { duration: 720, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' }), () => {})
}
