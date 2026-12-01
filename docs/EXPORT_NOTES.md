# Export notes: what depends on what

Source of truth: the latest published Artifact ("Little Universe", with the cartoon-artwork update). Everything below was checked by reading the code and by an automated smoke test (see README, "Testing").

## 1. What changed during export

| Area | In the Artifact | In this project |
|---|---|---|
| Files | One HTML file (inline CSS and JS) | `public/index.html`, `public/css/styles.css`, 12 JS files in `public/js/`, SVG assets |
| Titi AI | Browser calls Claude through the Artifact `sample` capability (`claude.use("sample")`) | Browser calls `POST /api/chat` on **your server**, which calls the Anthropic API with a key kept in an environment variable |
| System prompt | In browser code | Moved to `server/index.js` (the browser only sends the conversation) |
| Streaming | Answer streamed in as it was written | **Not streamed.** The whole answer appears at once. Streaming can be added later (server-sent events) |
| AI availability check | Asked the Artifact runtime | `GET /api/health` returns `{ai: true/false}` |
| Bug fixed | After an asynchronous availability check failed, the Titi AI page did not redraw until the first message was sent | The page now redraws as soon as the check finishes |
| Icons and art | Inline SVG in JS | Unchanged (`public/js/art.js`), plus standalone copies in `public/assets/illustrations/` |
| Favicon | Emoji | `public/assets/favicon.svg` (simple star) |

Not changed: layout, navigation, tasks, timer, discoveries, quizzes, challenges, favourites, Sound Room, Snack Break, note and surprise, theme toggle, draggable Titi AI button, animations, responsive behaviour.

## 2. Dependency audit

| Feature | Depends on | Works outside Claude? | What is needed |
|---|---|---|---|
| Navigation, Home, Study, Curiosity (discoveries, quiz, challenges), Sound Room links, Snack Break, Little Note, theme, draggable button | Browser only | Yes | Any static host |
| Saving tasks, favourites, sessions, quiz score, note, button position | Browser `localStorage` (keys `littleUniverse.v1`, `lu.fab`) | Yes. Works on a normal website | Nothing. Data stays on that browser and device. No sync, and it is lost if site data is cleared. Needs a real backend and accounts to sync |
| **Titi AI** | Artifact `sample` capability (original) | **No** | Node server in `server/`, a valid `ANTHROPIC_API_KEY`, paid API access and a host that can run Node. Without it, the app shows the honest "not connected" panel and everything else works |
| Sound Room "play" | Nothing. Links are only **search URLs** on Spotify, Apple Music and YouTube | Yes (links) | Real playback would need each service's SDK, developer account and user login. Not included |
| Focus timer | Browser clock and `setInterval` | Yes | Nothing. Counts only while the page is open. No background notifications |
| Fonts | System fonts only (Georgia, system-ui) | Yes | Nothing. No external fonts are loaded |
| Illustrations and icons | Inline SVG | Yes | Nothing. No external images |
| Content (facts, quizzes, snacks, music suggestions, messages) | Hard-coded in `public/js/content.js` | Yes | Edit that file to add or change content |

## 3. Simulated or hand-written things (not "live" data)
- Discoveries, quiz questions, coding challenges, snack ideas, break ideas and encouragement are **curated static content**, not fetched from anywhere.
- Music "recommendations" are a hand-picked list of search terms and artists, not a recommendation engine.
- Study statistics come only from tasks and timer sessions the user actually creates. Nothing is fabricated.
- "Daily discovery" rotates by calendar day from the fixed list.

## 4. External services
- **Anthropic API** (server-side only) for Titi AI.
- Outbound links the user clicks: `open.spotify.com`, `music.apple.com`, `www.youtube.com`. No scripts, trackers or analytics are loaded from them.
- No analytics, cookies, accounts or third-party scripts.

## 5. What is not included (honest gaps)
- **No automated test suite** in the repo. Only the smoke test described in the README was run, and its script is not shipped.
- **No build step, bundler or linter.** Plain files, by design.
- **No PWA manifest or service worker**, so no installable or offline mode.
- **No user accounts or cloud sync.**
- The live call to Anthropic was **not tested with a real key**. It was tested against a local mock of the Anthropic endpoint. The default model string `claude-sonnet-5-5` should be confirmed against your account.
- Not checked on real devices or browsers. Layout was reviewed in code and in a simulated browser only.
- `styles.css` is one file, not yet split into base, layout and component files.
- Accessibility was designed in (labels, focus rings, reduced motion) but no formal audit (screen reader, contrast tooling) was run. White text on Ocean Blue buttons is slightly under the usual contrast target (about 4.1:1).
