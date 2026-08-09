# Portfolio Update — Changelog

## Round 2 fixes (this update)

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
