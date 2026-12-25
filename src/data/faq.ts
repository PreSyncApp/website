import { support } from './site'
/** Answers may hold links. Every claim comes from the app's README, ARCHITECTURE and CHECKLIST. */
export const faq: [string, string][] = [
  ['What is PreSync?', 'A Windows app that shows your music and games on your Discord profile, with text, artwork and logos you design yourself. It finds what is playing or running, looks up the right images and keeps your activity up to date.'],
  ['Is PreSync free?', 'Yes. There is no paid version, no account and no ads.'],
  ['Which Windows versions are supported?', 'PreSync is built and tested on 64-bit Windows 11. It has not been tested on Windows 10. It uses Microsoft WebView2, which is part of Windows 11, and the installer fetches it if it is missing.'],
  ['Which music platforms are compatible?', 'Any player that reports what it plays to Windows. PreSync knows 32 of them by name, including Spotify, Apple Music, YouTube Music, TIDAL, Deezer, SoundCloud, Amazon Music and Qobuz. VLC 3, MusicBee, foobar2000, AIMP, Winamp and iTunes need a small plugin first, and <a href="/docs/#players">the documentation names each one</a>.'],
  ['Which games are supported?', 'More than 21,000 games from Discord’s public list, plus what Steam, Epic Games, GOG, Ubisoft, EA, Riot, Battle.net, Rockstar, Xbox and the Microsoft Store have installed. If a game is not recognized, add it by hand, with its own name and image.'],
  ['Does PreSync require Discord to be running?', 'Yes, the desktop app. Discord in a browser cannot receive Rich Presence. If Discord is closed, PreSync waits and connects by itself once it opens.'],
  ['Does it work in the background?', 'Yes. Close the window and PreSync keeps working from the tray. It can also start with Windows.'],
  ['Why do I need a Discord application ID?', 'Discord only accepts Rich Presence from a registered application. Creating one is free, and you only do it once. The ID is a public number, and PreSync never asks for a password or a token. <a href="/docs/#setup">The setup guide shows each step</a>.'],
  ['Can I import my own logos?', 'Yes. Import a picture, crop it, add text or a gradient, or remix an existing logo. Discord cannot load files from your PC, so your own images need one upload to your Discord application, or an image host of yours. PreSync exports them with the right names.'],
  ['Does PreSync store my data?', 'Only on your PC, in your Windows user folder. There is no telemetry. To find covers and game details, it sends things like a song title to public services such as Apple or Roblox. <a href="/privacy/">The privacy page lists them all</a>, with what each one receives and how to turn it off.'],
  ['Why does Windows warn me about the installer?', 'The installer is not code-signed yet, so Windows SmartScreen may show a notice. You can compare the file with the SHA-256 checksum next to the download button.'],
  ['How can I report a bug?', `On <a href="${support}">the PreSync Discord server</a>. PreSync can export its log from the Settings page, which helps a lot.`],
]
