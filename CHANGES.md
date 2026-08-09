# Portfolio Update — Changelog

## Round 4 fix (this update) — the site was never actually deployed

**Why https://kyrollos10520.github.io/my-portfolio/ shows nothing:** I checked
your `my-portfolio` repo on GitHub directly. It only has raw source code
(`src/`, `index.html`, `package.json`, ...) sitting on the `main` branch —
there is no `gh-pages` branch and no `.github/workflows` folder. GitHub Pages
doesn't run `npm run build` for you; it only serves static files that already
exist somewhere in your repo. Since a built `dist/` folder has never existed
anywhere in this repo, there was nothing for Pages to serve — this isn't a
code bug, the site just hasn't been deployed yet.

**Fix:** added `.github/workflows/deploy.yml` — a GitHub Actions workflow
that automatically builds the site with `npm run build` and publishes the
result to GitHub Pages every time you push to `main`.

### What you need to do (one-time, ~2 minutes)
1. Push this updated project to your `my-portfolio` repo on `main`
   (this replaces/adds `.github/workflows/deploy.yml` plus all the earlier fixes).
2. On GitHub, go to your repo → **Settings → Pages**.
3. Under **Build and deployment → Source**, select **"GitHub Actions"**
   (not "Deploy from a branch" — you don't have a gh-pages branch, and don't need one).
4. Push to `main` (or go to the **Actions** tab and manually re-run the
   "Deploy to GitHub Pages" workflow). Watch it run in the Actions tab —
   it takes about a minute.
5. Once it shows green, https://kyrollos10520.github.io/my-portfolio/ will
   be live.

If the Actions run fails, open its log in the **Actions** tab and send me
the error — happy to debug further.

## Round 3 fixes (previous update)

- **Contact form validation → react-hook-form + zod.** Replaced the manual
  `validate()`/error-object logic in `useContactStore` with a proper schema
  in `src/lib/contactSchema.js` (name required, real email format required,
  message required with a 10-character minimum, subject optional, all with
  sane max lengths) wired up via `react-hook-form` + `@hookform/resolvers/zod`
  in `ContactSection.jsx`. `useContactStore` now only tracks send state/character
  animation — form state and validation live in the form itself, which is the
  correct separation of concerns.
- **Contact form now sends real email to kyrolloskaram504@gmail.com** using
  EmailJS (`src/lib/sendContactEmail.js`) — a client-side email service that
  works from a static site with no backend needed. **This needs a one-time
  setup on your end** (5 minutes, free tier):
  1. Sign up at https://www.emailjs.com
  2. Add an Email Service (connect your Gmail) → copy the Service ID
  3. Create an Email Template with "To email" set to `kyrolloskaram504@gmail.com`,
     using variables `{{from_name}}`, `{{from_email}}`, `{{subject}}`, `{{message}}`
     → copy the Template ID
  4. Copy your Public Key from Account → General
  5. Copy `.env.example` to `.env` and fill in the three values
  6. Restart `npm run dev` / rebuild
  Until `.env` is filled in, the form correctly shows "Transmission failed"
  instead of silently pretending to succeed — full instructions are also in
  the comment header of `src/lib/sendContactEmail.js`.
- **Fixed your email showing in capital letters.** The bug wasn't in the data —
  `kyrolloskaram504@gmail.com` was already stored correctly in lowercase in
  `portfolioData.js`. The email link in `ContactSection.jsx` had a Tailwind
  `uppercase` class applied to it (shared with the LinkedIn/GitHub links next
  to it), which visually forced the *display* of the email into all caps even
  though the underlying string — and the `mailto:` link itself — were always
  correct. Removed `uppercase` from that specific link and added `lowercase`
  to guarantee it always displays exactly as typed.

## Round 2 fixes (previous update)

- Diagnosed and fixed the root cause of images not appearing: no `base` set
  in `vite.config.js` plus hardcoded `/assets/...` paths, which 404 under any
  deployment subpath (e.g. GitHub Pages project sites). Fixed with `base: './'`
  and `import.meta.env.BASE_URL`-prefixed paths throughout.
- Fixed a real CSS bug on the hero character wrapper (`App.jsx`): missing
  explicit `width` on a container whose child used `width: 100%`.
- Added your photo with the gun (`char_aim.png`) to the About/Projects/Skills
  section pages via a new shared `SectionCharacter` component.
- Fixed the Foodics project mix-up: replaced "Mealify" with the real repo
  [foodics-internship-2026-FE-batch2](https://github.com/nasserahmed009/foodics-internship-2026-FE-batch2).


- **Found the real reason no images appeared on the main page:** `vite.config.js` had no
  `base` set, and every image/audio/CV path in the code was a hardcoded root-absolute path
  like `/assets/images/character/char_idle.png`. That only works if the site is deployed at
  a domain root. If it's hosted anywhere under a subpath — most commonly **GitHub Pages
  project sites** (`username.github.io/portfolio-final/`) — every one of those paths 404s
  silently, so every image (and audio file, and the CV download) fails to load. Fixed by:
  - Setting `base: './'` in `vite.config.js`
  - Rewriting every hardcoded `/assets/...` path in the app (character images, CV path,
    all 5 audio files) to use `` `${import.meta.env.BASE_URL}assets/...` `` instead, so
    paths resolve correctly regardless of where the site is deployed.
- **Also fixed a real CSS bug** on the hero-page character wrapper in `App.jsx`: the
  container had `height` set but no `width`, while `CharacterSprite`'s root div inside it
  used `width: '100%'`. A percentage-width child inside a parent with no definite width
  can collapse to 0px — this was very likely contributing to the character not rendering.
  Gave the wrapper an explicit `width: 'min(48vw, 680px)'`.
- **Your photo with the gun now appears on every section page** (About / Projects / Skills),
  not just Contact. Added a new `SectionCharacter` component — `char_aim.png` anchored in
  the bottom-right corner of each section, consistent across all three. Contact keeps its
  own richer character panel (idle → running-on-send) since that was already working well.
- **Fixed the Foodics project mix-up:** replaced the incorrectly-attributed "Mealify" entry
  with your actual Foodics internship repo:
  [`foodics-internship-2026-FE-batch2`](https://github.com/nasserahmed009/foodics-internship-2026-FE-batch2)
  (owned by your teammate `nasserahmed009` — team/batch repo, so linked as-is).
- Re-verified the shoot-to-reveal-sections mechanic (`useProjectileSequence.js`) — each of
  the 4 bullets fires in sequence and reveals exactly one section; confirmed this logic was
  already correct and didn't need changes.

**Important — please verify after this fix:** I don't have a live browser in this sandbox
(network restrictions block downloading a headless browser), so I could not visually confirm
the rendered page myself. I'm confident in the root-cause diagnosis (`base` path + hardcoded
absolute paths is a very common, well-documented Vite/GitHub-Pages failure mode that matches
your symptoms exactly), but please pull this down, run it, and tell me if the image still
doesn't show — if so, send me the browser console error and I'll dig further.


## Fixed

- **Character image transparency bug (the "bad background" issue)** — `char_idle.png`,
  `char_aim.png`, and `char_run_strip.png` in `public/assets/images/character/` had broken
  transparency: `char_aim`/`char_run_strip` had a fully opaque white background, and
  `char_idle` had a corrupted checkerboard pattern baked into the pixels instead of real
  alpha. This is what was showing up as an ugly box behind you on the Contact page (and,
  more subtly, on the hero/grid phases too). All three images were re-processed with proper
  background removal and cleaned of stray artifacts — they now composite cleanly on any
  background.

## Updated to match your new CV

- `src/data/portfolioData.js` — bio/summary rewritten to match your current CV, "Energetic"
  renamed to "Energetic Present", **added the Foodics Folks internship** (was missing
  entirely — replaced a stale "ElevvoPathways" entry that isn't on your new CV).
- `src/data/skillsData.js` — added **TypeScript** and **TanStack Query** to the frontend
  skill group to match your CV's technical skills list.
- `public/assets/Kyrollos_Karam_full-stack_developer.pdf` — replaced with the CV you just
  uploaded (the old one in the project was a stale 5KB placeholder).

## GitHub integration — chosen projects

I pulled your real GitHub (`github.com/kyrollos10520`) and matched/added projects with real
repo links in `src/data/projectsData.js`:

| Project | GitHub |
|---|---|
| Job Tracker | ✅ linked to real `Job_Tracker` repo |
| E-Commerce Store (new) | ✅ linked to real `e-commerce-store` repo (Next.js/TS) |
| Taskflow (new) | ✅ linked to real `Taskflow` repo |
| SocialApp (new) | ✅ linked to real `SocialApp` repo |
| Mealify (new) | ✅ linked to real `mealify` repo — thematically ties to your Foodics/SNO Gelato work |
| Kero Luxe | ⚠️ no public repo matched this name on your GitHub — currently links to your profile |
| NTI E-Commerce (Laravel) | ⚠️ no public PHP/Laravel repo found on your GitHub — currently links to your profile |

**Action needed from you:** if Kero Luxe or the NTI project live in private repos, or under
different repo names, send me the repo names/links and I'll wire them in directly instead of
the generic profile link.

## Already built (verified, not rebuilt)

Your "shoot to reveal sections" concept was **already implemented** — I didn't need to build
it from scratch:
- Hero page → click "Activate Sequence" → character aims and fires 4 bullets in sequence
  (`useProjectileSequence.js`), each one revealing one section (About / Projects / Skills /
  Contact) in a 2×2 grid (`SectionGrid.jsx`).
- The character image already drops in from the top and is horizontally fixed/centered on
  the hero page (`CharacterSprite.jsx`, animated from `y: -600` down to rest, centered via
  `left: 50%` + `translateX(-50%)` in `App.jsx`).

I verified this logic is intact and didn't touch it beyond the image asset fix above.

## Photos

If you want real photos of yourself (not just the 3D-style character render) anywhere in the
site — e.g. a headshot on the About or Contact section — send them over and I'll drop them in
and adjust the layout around them.

## Running it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build (verified working — builds clean)
```

Note: `node_modules`, `dist`, and `.git` were stripped from this download to keep the file
size reasonable — run `npm install` to restore dependencies.
