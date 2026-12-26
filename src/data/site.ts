import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

export const version = '2.5.1'
export const support = 'https://discord.gg/presync'
export const github = 'https://github.com/PreSyncApp/desktop'
export const portal = 'https://discord.com/developers/applications'

// People download from the GitHub release. `file` is the same installer on this site: installed copies update from it, and size and checksum come from it, so the page can never state a wrong one.
const name = `PreSync_${version}_x64-setup.exe`
const file = readFileSync(join(process.cwd(), 'public/download', name))
export const download = { href: `${github}/releases/download/v${version}/${name}`, file: `/download/${name}`, name, size: `${(file.length / 1e6).toFixed(1)} MB`, bytes: file.length, sha256: createHash('sha256').update(file).digest('hex') }

/** The app's built-in themes, plus the one made for this page. `bg` and the accents are the app's values. */
export const themes = [
  { id: 'night', name: 'Night', accent: '#E6EEF7', accent2: '#8FA3C4', bg: '#0A0E1B' },
  { id: 'midnight', name: 'Midnight', accent: '#7C9CFF', accent2: '#B9A5FF', bg: '#0B0D14' },
  { id: 'aurora', name: 'Aurora', accent: '#3DDC97', accent2: '#5BC8F5', bg: '#07110F' },
  { id: 'neon', name: 'Neon', accent: '#FF3DAE', accent2: '#7B5CFF', bg: '#0E0812' },
  { id: 'minimal', name: 'Minimal', accent: '#0071E3', accent2: '#40A9FF', bg: '#000000' },
  { id: 'monochrome', name: 'Monochrome', accent: '#E8E9ED', accent2: '#8E929C', bg: '#0C0C0D' },
  { id: 'cyber', name: 'Cyber', accent: '#F4E409', accent2: '#19E3E3', bg: '#0D0D08' },
  { id: 'crimson', name: 'Crimson', accent: '#F0384E', accent2: '#FF8A73', bg: '#12080A' },
  { id: 'ocean', name: 'Ocean', accent: '#22A7F0', accent2: '#4FE0D0', bg: '#060F16' },
] as const
/** As in the app, these keep the logo in its original silver. */
export const untinted = ['night', 'minimal', 'monochrome']
