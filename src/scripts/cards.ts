// Runs the clocks of every Discord card on the page, like the timers on a real profile.
import { clock } from '../lib/tile'
export const field = (card: Element, name: string) => card.querySelector<HTMLElement>(`[data-f="${name}"]`)!
const began = new WeakMap<Element, number>()

export function play(card: HTMLElement, at: number, len?: number) {
  card.dataset.at = String(at)
  if (len) { card.dataset.len = String(len); field(card, 'len').textContent = clock(len) }
  began.set(card, Date.now())
  draw(card)
}
function draw(card: HTMLElement) {
  const at = Number(card.dataset.at) + Date.now() - (began.get(card) ?? Date.now()), len = Number(card.dataset.len)
  const now = len ? at % len : at
  field(card, 'now').textContent = clock(now)
  if (len) card.querySelector<HTMLElement>('.bar i')!.style.setProperty('--p', String(now / len))
}
const cards = [...document.querySelectorAll<HTMLElement>('.dc')]
cards.forEach((c) => began.set(c, Date.now()))
setInterval(() => { if (!document.hidden) cards.forEach(draw) }, 1000)
