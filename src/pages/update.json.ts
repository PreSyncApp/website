// What installed copies of PreSync read to learn about a new version. They only run an installer whose signature is right.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { download, version } from '../data/site'
const signature = readFileSync(join(process.cwd(), 'src/data/installer.sig'), 'utf8').trim()
export const GET = () => new Response(JSON.stringify({ version, platforms: { 'windows-x86_64': { signature, url: `https://presync.fun${download.file}` } } }))
