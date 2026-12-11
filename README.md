# BandBook

Chord charts with freehand annotations for a band. Charts, PDFs and set lists are shared with the whole band; each member's annotations stay private. Works offline once installed. Runs in the browser (add it to the home screen); a native iOS/Android wrapper comes later.

## How it fits together

```
phone / tablet / laptop  --(https)-->  one Cloudflare Worker  --> D1 database (charts, sets, members, annotations)
   (app + local copy)                  (serves the app + API)  --> KV store    (PDFs and images)
```

Everything is on your own free Cloudflare account. There are no Google permissions and no per-member accounts: members type a **band invite code** once.

## Setting it up (once, about 10 minutes)

Needs [Node.js](https://nodejs.org) on a computer, and a free [Cloudflare account](https://dash.cloudflare.com/sign-up) (no card).

```
npm install
npm run setup
```

The script signs you in to Cloudflare, creates the database and file store, deploys the app, and sets your invite code and an admin code. At the end it prints the band address. Re-run it any time; it reuses what exists.

Then, for each member: open the address, add it to the home screen, **Settings > Your band**, enter the invite code and their name, **Join band**, then **Sync**. Songs only appear for the band once someone shares them (**More > Share with the band**, or **Settings > Your band > Share all local songs**).

**A second device for the same person** (phone and tablet): on the first device tap **Settings > Your band > Link another device** to get a one-time code (good for 10 minutes), then on the other device open **Settings > Your band > Already joined on another device?**, type the code and tap **Link this device**. Both devices are one member with the same private annotations. Joining a second time with the invite code would create a second, separate member instead.

Stick to one browser or installed app per device: each keeps its own saved data.

### Updating the app later

`npm run deploy` publishes the current files. To make that automatic, connect this GitHub repo in the Cloudflare dashboard (Workers & Pages > bandbook > Settings > Builds). After that, every push to `main` redeploys.

## What is shared and what is private

| What | Where | Who sees it |
|---|---|---|
| Chord charts, PDFs, images, set lists, folder names | Band database | Everyone who joined |
| Your annotations, transpose and metronome tempo | Band database, tied to your device's token | Only you (the server never sends them to anyone else) |
| Song info for PDFs and images, attached audio files up to 20 MB (shared songs) | Band database and file store | Everyone who joined |
| Display preferences, audio files over 20 MB | This device | Only you |

Editing together: if two people change different lines of a song, sync merges both changes. If they change the same lines, sync stops for that song, marks it with a red **conflict** tag and shows both versions: **Use mine**, **Use the band's**, **Keep both** (yours becomes a separate "... (my edits)" song) or **Decide later**. Nothing uploads until you choose, so nobody's version is overwritten. Two people changing the same set list keeps yours as "... (my edits)". Every shared chart also keeps its last 20 saved versions: **More > Version history** lists who changed it and when, and **Restore** puts an old version back as a normal edit.

Chord shapes: the shape you pick in the chord diagrams is saved in the song as a standard ChordPro `{define: ...}` line, so it syncs, is backed up and exports with the song. **Capo:** the capo in Song info is the band's default. The chords you write are the sounding ones, and the chart and diagrams show the shapes to play with the capo. Everyone can set their own capo with the Capo −/+ next to transpose; it is saved only for them, per song, and follows them to their other devices.

**Someone with no signed-in device left** (lost, wiped or cleared): **Settings > Your band > Members > Recovery code** next to their name (asks for the admin code). They type it under **Already joined on another device? Or have a recovery code?** and get their annotations back. It works once, for 30 minutes. Tick the lost or stolen box to sign out their old devices. If they already joined again with the invite code, they tap **Leave band** first, and you can then remove the extra entry. Only annotations they had synced come back.

Removing someone: **Settings > Your band > Members** (asks for the admin code) locks their device out, including any devices linked to them. To change the invite code, run `npx wrangler secret put INVITE_CODE`.

## Help for members

The user manual is in the app: **Settings > Help**. Its text is in `public/js/help.js`; update it with any change to how the app is used.

## Features

Chord charts (ChordPro) with transposing, folders, set lists with running time, drag and drop, freehand annotations (pen, highlighter, eraser, text), metronome with count-in, stage view, chord diagrams for guitar and ukulele with a voicing picker (including standard barre shapes and your own typed fingerings), capo view, a Fit button that sizes the text so the longest line fits without wrapping, Nashville/Roman numerals, version history and conflict resolution, a link-another-device code, PDF and image songs, audio links or attached audio, backup/restore, and a "Ready for offline" check.

## Playing live with a click and backing track

Attach the track to the song (20 MB or less to share it), save the song's tempo, then tap **Click** on the audio bar. Set where beat 1 falls (**Find first sound**, then nudge), and tap **Start with click**. With **Click left, track right** on, a stereo Y-cable sends the click to your in-ears and the track (in mono) to the PA. Beat 1 is saved with the song; Sync on each device before the gig.

The track needs one steady tempo. Run the audio from one device, over a cable (Bluetooth adds delay), with notifications off.

## Running locally

```
npm run dev                      # the whole thing on http://localhost:8787 (local database)
npm test                         # unit tests
npm run test:server              # server integration test (starts its own local worker)
```

For local dev put `INVITE_CODE=...` and `ADMIN_CODE=...` in a file named `.dev.vars` (it is git-ignored and never served).

## Code map

```
public/                     the app (this folder is what gets served)
  index.html, styles.css, sw.js, manifest.webmanifest
  js/chordpro.js            parse, transpose, numerals, render (tested)
  js/diagram.js             chord voicings + SVG diagrams (tested)
  js/metronome.js           WebAudio metronome (tested)
  js/live.js                click + backing track on one audio clock (tested)
  js/ink.js                 annotation canvas
  js/store.js               IndexedDB + settings
  js/server.js              client for the band server
  js/sync.js                two-way sync: revisions, merging, parked conflicts
  js/merge.js               three-way line merge for song text (tested)
  js/sets.js, order.js, dnd.js   set lists, ordering, drag and drop (tested)
  js/docview.js             PDF (pdf.js, loaded lazily) and images
  js/backup.js              backup / restore (tested)
  js/offline.js             "ready for offline" check (tested)
  js/app.js                 UI wiring
  vendor/                   pdf.js 3.11.174 (Apache-2.0)
worker/index.js             the server (API)
worker/schema.sql           database tables
worker/setup.mjs            one-time setup script
wrangler.toml               Cloudflare configuration
tests/, tests-integration/  unit tests, server test
```

## Limits worth knowing

- Free-tier limits are generous for a band (on Cloudflare's free plan, roughly: 100,000 requests a day, a 5 GB database, 1 GB of file storage and 1,000 file uploads a day; check their pricing page for current numbers). A PDF is capped at 20 MB.
- Member sign-in is a shared invite code plus a per-device token. That is right for a band's charts, not for secrets.
- PDF and image songs: their info (tempo, length, audio) is stored per device. PDFs can't be transposed.
- Chord voicings come from an algorithm plus a set of standard moveable barre shapes. Check shapes you rely on, and type your own fingering with the ✎ button if one is missing.
- Version history keeps the last 20 versions of each chart, starting from the first change after it was introduced.

## Porting to iOS / Android

Wrap `public/` with Capacitor. The app talks to the band server over plain HTTPS, so nothing about sync changes. Pen input uses Pointer Events and works with Apple Pencil and Android styluses.

> Deploys automatically: every push to `main` is built and deployed by Cloudflare Workers Builds.

## Keeping the band private

- The address of your server is not secret, so the invite code is the front door. Make it long and random (not the band name), and change it with `npx wrangler secret put INVITE_CODE` (or in the Cloudflare dashboard: Workers & Pages > bandbook > Settings > Variables and Secrets) once everyone has joined. Members who already joined stay signed in; only new people need the new code.
- Wrong guesses are limited to 8 per 10 minutes per address, for both the invite code and the admin code.
- Songs, set lists, files and annotations are only served to a signed-in member. Removing a member under Settings > Your band > Members locks their device out.
- Turn on two-step sign-in for your GitHub and Cloudflare accounts.
