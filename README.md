# Titi's Little Universe

A personal study, curiosity and music companion: Home, Study Corner (tasks and focus timer), Curiosity Corner (discoveries, quizzes, challenges, saved items), Titi AI, Sound Room, Snack Break and A Little Note. Exported from the Claude Artifact into a standalone project.

Front end: plain HTML, CSS and JavaScript, no build step. Back end: a small Node and Express server that serves the site and keeps the Anthropic API key private for Titi AI.

## Requirements
- Node.js 18 or newer (`node -v`)
- npm
- For Titi AI only: an Anthropic API key (console.anthropic.com) with API credit

## Run locally
```bash
npm install
cp .env.example .env        # Windows: copy .env.example .env
# edit .env and set ANTHROPIC_API_KEY=your key (optional: the app runs without it)
npm start
# open http://localhost:3000
```
Without a key everything works except Titi AI, which shows a clear "not connected" panel.

**Open `public/index.html` directly from disk?** The pages work, but Titi AI will not, because it needs the server.

## Environment variables (server only)
| Variable | Required | Default | Purpose |
|---|---|---|---|
| `ANTHROPIC_API_KEY` | For Titi AI | none | Secret key. Never put it in `public/` or commit `.env` |
| `ANTHROPIC_MODEL` | No | `claude-sonnet-5-5` | Model used for Titi AI. Confirm the name in your Anthropic console |
| `PORT` | No | `3000` | Port to listen on (most hosts set this for you) |
| `RATE_LIMIT_PER_MINUTE` | No | `10` | Chat requests per IP per minute |
| `DAILY_REQUEST_CAP` | No | `200` | Total chat requests per day, to cap your spend |
| `TRUST_PROXY` | No | `0` | Set `1` behind one reverse proxy so rate limits see real client IPs |
| `ANTHROPIC_API_URL` | No | Anthropic messages endpoint | Only for testing against a mock |

## Project structure
```
server/index.js          Express server: static files, /api/health, /api/chat (Anthropic proxy), rate limits, security headers
public/index.html        Page shell and script order
public/css/styles.css    All styling, colour variables, light and dark themes, responsive rules
public/js/
  core.js                helpers, saved state (localStorage), toast
  content.js             facts, quizzes, challenges, music moods, snacks, messages
  art.js                 original SVG illustrations and mascot
  navigation.js          icons, section navigation, theme toggle, draggable Titi AI button
  home.js study.js       Home dashboard; Study Corner (tasks, timer)
  curiosity.js           Curiosity Corner and the Titi AI page markup
  ai.js                  Titi AI client (calls /api/chat)
  sound.js snack.js note.js
  app.js                 rendering, event handling, startup
public/assets/           favicon and standalone copies of the illustrations
docs/EXPORT_NOTES.md     what depends on Claude, storage or services, and what is missing
docs/ILLUSTRATION_GUIDE.md  how to refine the artwork
```
The JS files are classic scripts that share one global scope and load in the order listed in `index.html`. Keep that order if you add files.

## API
- `GET /api/health` returns `{ "ai": true|false }`.
- `POST /api/chat` with `{ "messages": [{ "role": "user"|"assistant", "content": "..." }] }` returns `{ "text": "..." }`. Rules: 1 to 20 messages, alternating, starting and ending with `user`, each up to 2000 characters. Errors: 400 invalid, 429 rate limited, 502 upstream failure, 503 no key configured.

## Deployment
**Option A: one Node host (simplest).** Any host that runs Node: Render, Railway, Fly.io, a VPS.
1. Push the project to a private Git repository (`.env` is git-ignored).
2. Create a web service. Build command: `npm install`. Start command: `npm start`.
3. Add environment variables in the host's dashboard (at least `ANTHROPIC_API_KEY`; set `TRUST_PROXY=1`).
4. Use the host's HTTPS and optionally a custom domain.

**Option B: static front end plus separate API.** Host `public/` on a static host and run only `server/` elsewhere. Then either put both behind one domain with a reverse proxy routing `/api`, or change the two `fetch("/api/...")` calls in `public/js/ai.js` to your API's full URL and add CORS to the server.

## Before you share it publicly
- Titi AI spends **your** API credit. Keep `DAILY_REQUEST_CAP` low, set a spending limit in the Anthropic console, and consider putting the site behind a password or an unlisted URL. The built-in limits are in memory and reset when the server restarts.
- Saved data lives in each visitor's own browser (`localStorage`). It is not sent anywhere and does not sync between devices.
- The site loads no third-party scripts, fonts or trackers. A strict Content-Security-Policy is set by the server. If you add outside scripts or images, update it in `server/index.js`.
- Personal note text is stored only in the browser. If you pre-write a message for Titi, put it in the note field after deployment, or add it as default text in `public/js/note.js`.

## Testing
No test suite is included. A smoke test was run against this exact code: the server with and without a key, request validation, the rate limit, the key header reaching a mock upstream, the front end driven through every section, and Titi AI answering via the mock. A real Anthropic call and real-device checks still need doing by you. Manual checklist:
1. `npm start`, open the site, visit all seven sections on a phone-sized window.
2. Add, edit, complete and delete a task. Reload and confirm it persists.
3. Run the timer: start, pause, resume, reset.
4. Quiz, challenge hint, random topic, save and remove a favourite.
5. Sound Room: change mood, open a search link.
6. Open the note envelope; write and save a personal note; reset data.
7. With a key set, ask Titi AI a question and a follow-up. With no key, confirm the "not connected" panel.
8. Drag the floating Titi AI button; reload and confirm it stays put.
9. Toggle light and dark mode.

## Known limitations
See `docs/EXPORT_NOTES.md`, sections 1, 2 and 5.
