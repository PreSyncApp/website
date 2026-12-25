import data from './marks.json'
export type Mark = { name: string; hex: string; scale: number; look: string; w: number; h: number; body: string }
/** Brand marks from Simple Icons and Font Awesome Brands, as PreSync recolours them. */
export const marks = data as Record<string, Mark>
/** The app's palette, in the order of its library filter. */
export const palette: [string, string][] = [['Red', '#E5383B'], ['Orange', '#F77F00'], ['Amber', '#F5B700'], ['Green', '#1FB155'], ['Teal', '#0FA3A3'], ['Blue', '#2F7BFF'], ['Purple', '#8B3DFF'], ['Pink', '#FF4F9A'], ['White', '#F5F5F7'], ['Black', '#101114'], ['Monochrome', '#6B6F78']]
