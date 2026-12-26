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

## The intro

Chrome drops become the logo, which flies to the bar. `public/intro.js` decides when it plays: when someone arrives or reloads the home page. `src/components/Intro.astro` holds its timing, `src/scripts/liquid.ts` draws the chrome from the measures of the official logo, so new logo proportions need new measures there. To remove it, delete these three files, their lines in `src/pages/index.astro` and their test.

## Put it online

The site is on GitHub Pages, from this repository. Every push to `main` builds and publishes it in about a minute (`.github/workflows/deploy.yml`), so run the tests first. The domain's DNS is at Hostinger.

GitHub Pages sends no security headers. The content rule is therefore in `src/layouts/Base.astro`: a script, picture or font from another site is blocked until you add it there. `public/.htaccess` only counts if the site moves to an Apache or LiteSpeed host, such as Hostinger.

`public/og.jpg` is the picture shown when the link is shared.
