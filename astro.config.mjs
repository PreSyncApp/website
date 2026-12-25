import { defineConfig } from 'astro/config'
export default defineConfig({
  site: 'https://presync.fun',
  // Scripts stay in files, so the server can forbid inline ones.
  // The CSS minifier moves animation-timeline into the animation shorthand, which browsers then reject.
  vite: { build: { assetsInlineLimit: 0, cssMinify: false } },
  build: { inlineStylesheets: 'never' },
  devToolbar: { enabled: false },
})
