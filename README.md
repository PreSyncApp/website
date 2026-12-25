# presync.fun

The website of PreSync. Astro and TypeScript, built into plain files. No cookies, no analytics, nothing loaded from other sites.

```
npm install
npm run dev       # work on it, http://localhost:4321
npm run build     # writes dist/
npm test          # after a build: links, anchors, installer checksum, color rules
npm run check     # types
```

## A new version of PreSync

1. Put the new installer in `public/download/` and delete the old one.
2. Change `version` in `src/data/site.ts`. Size and checksum are read from the file.
3. Add the release at the top of `src/pages/changelog.astro`. If the app contacts a new service, add it to `src/pages/privacy.astro`.
4. Songs shown on the site are in `src/data/tracks.ts`, their covers and the game pictures in `src/assets/art/`.
5. Replace the captures in `src/assets/app/` if the interface changed (2560 x 1424, `games-tall.png` 2560 x 1800, "Night" theme).
6. `npm run build`, then `npm test`.

## Put it online (Hostinger)

Nothing here publishes by itself. On 25 December 2026, presync.fun still showed Hostinger's parking page.

1. In hPanel, add a website for presync.fun and turn on its free SSL certificate. `.htaccess` sends every visitor to https, so the certificate comes first.
2. Upload everything inside `dist/` to `public_html/`, the hidden `.htaccess` included. It holds the 404 page, the cache times and the security headers.
3. Open the site, download the installer once, and compare its checksum with the one shown.

`public/og.jpg` is the picture shown when the link is shared.
