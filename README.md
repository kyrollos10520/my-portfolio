# Kyrollos Karam — 3D Portfolio

An interactive, game-inspired portfolio built with React Three Fiber. Instead of a
scrolling page, the hero screen puts you in control of a character who **shoots
to reveal each portfolio section** — every bullet fired unlocks one section
(About, Projects, Skills, Contact).


**Live site:** https://kyrollos10520.github.io/my-portfolio/


![Status](https://img.shields.io/badge/status-active-brightgreen)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Three.js](https://img.shields.io/badge/React%20Three%20Fiber-8.x-black?logo=three.js)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)

---

## ✨ Features

- **Shoot-to-reveal navigation** — fire a 4-shot sequence from the hero screen;
  each shot reveals one portfolio section in an animated grid
- **Fully custom character sprite system** — idle, aim/shoot, and running
  animations driven by a single character rig (`char_idle.png`, `char_aim.png`,
  `char_run_strip.png`)
- **Real, working contact form** — validated with `react-hook-form` + `zod`,
  and sends real email via EmailJS (see [setup](#contact-form-setup) below)
- **Live GitHub-linked project cards** — every project links to its real
  public repository
- **Retro-HUD aesthetic** — custom cyberpunk/arcade visual language throughout,
  built with Tailwind CSS and Framer Motion
- **Ambient sound design** — background music, gunshot SFX, and a success
  chime, all togglable

## 🛠️ Tech Stack

| Layer | Tools |
|---|---|
| Framework | React 18, Vite 5 |
| 3D / Graphics | React Three Fiber, `three`, `@react-three/drei` |
| Animation | Framer Motion |
| Styling | Tailwind CSS |
| State | Zustand |
| Forms & Validation | React Hook Form + Zod |
| Email | EmailJS |

## 📁 Project Structure

```
src/
├── app/                 # Root App component & phase routing
├── components/          # Shared UI (hero, sections, common)
├── data/                # Portfolio content (bio, projects, skills)
├── hooks/                # useProjectileSequence — the shoot-to-reveal logic
├── lib/                  # Zod schema, EmailJS integration
├── sections/             # About / Projects / Skills / Contact pages
├── store/                # Zustand stores (portfolio phase, audio, contact)
└── three/                 # Character sprite, projectile system, canvas setup
```

## 🚀 Getting Started

```bash
# install dependencies
npm install

# run the dev server
npm run dev

# build for production
npm run build

# preview the production build locally
npm run preview
```

### Contact form setup

The contact form sends real email through [EmailJS](https://www.emailjs.com)
(free tier, no backend required):

1. Create a free EmailJS account
2. Add an **Email Service** (e.g. connect your Gmail) → copy the **Service ID**
3. Create an **Email Template** with the "To email" field set to your address,
   using the variables `{{from_name}}`, `{{from_email}}`, `{{subject}}`,
   `{{message}}` in the body → copy the **Template ID**
4. Copy your **Public Key** from *Account → General*
5. Copy `.env.example` to `.env` and fill in the three values:
   ```
   VITE_EMAILJS_SERVICE_ID=
   VITE_EMAILJS_TEMPLATE_ID=
   VITE_EMAILJS_PUBLIC_KEY=
   ```
6. Restart the dev server / rebuild

Full details are also documented in `src/lib/sendContactEmail.js`.

## 📦 Deployment

This project builds to static files (`npm run build` → `dist/`), so it can be
hosted anywhere: GitHub Pages, Vercel, Netlify, etc.

`vite.config.js` uses `base: './'` so the build works correctly whether it's
deployed at a domain root or under a subpath (e.g. a GitHub Pages project site
like `username.github.io/repo-name/`). If you deploy to a **custom domain
root**, `base: './'` still works fine — no change needed.

### Deploying to GitHub Pages

```bash
npm run build
# then push the contents of dist/ to a gh-pages branch,
# or use a GitHub Action / the `gh-pages` npm package
```

## 🎮 How It Works

1. **Hero phase** — character stands idle, waiting for input
2. **Firing phase** — clicking "Activate Sequence" triggers 4 shots in order
   (`useProjectileSequence.js`); each shot reveals one section
3. **Grid phase** — all 4 sections are shown as cards; click one to open it
4. **Section phase** — full detail view of About / Projects / Skills / Contact,
   with a "back to grid" control to return

## 📄 License

Personal portfolio project — feel free to use the shoot-to-reveal mechanic
and architecture as inspiration for your own site, but please don't reuse the
personal content (bio, CV, project descriptions) as-is.

## 📬 Contact

- Email: kyrolloskaram504@gmail.com
- GitHub: [@kyrollos10520](https://github.com/kyrollos10520)
- LinkedIn: [kyrillos-karam-haleem](https://linkedin.com/in/kyrillos-karam-haleem)
