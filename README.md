# vcvv-portfolio

Personal portfolio website for Vince Carl Viaña — Full-Stack Developer, with an AI chatbot that answers questions about his work.

## Stack

| Layer | Tech |
|---|---|
| Frontend | React 19, Vite 7, Tailwind CSS v4, Framer Motion v12 |
| UI primitives | shadcn/ui (Base UI), class-variance-authority, tw-animate-css |
| Scroll | Lenis smooth scroll |
| Icons | Lucide React, React Icons |
| Chat rendering | react-markdown |
| Chatbot backend | Vercel serverless function in `api/chat.js`, OpenAI GPT-4o-mini |
| Hosting | Vercel (see "Hosting history" for the dormant AWS setup) |
| Analytics | Vercel Analytics |

## Project Structure

```
api/
  chat.js               # Vercel serverless chatbot endpoint (in-memory rate limiting)
scripts/
  generate-prompt.js    # Writes prompt.json (+ .env.generated), only needed for the AWS option
  system-prompt.js      # Builds the chatbot prompt from data.js (imported by api/chat.js)
  convert-images.mjs    # One-off PNG/JPG -> WebP converter (needs `sharp`, not a dependency)
src/
  App.jsx               # Layout root and the tablet layout
  main.jsx              # Lenis setup, optional Lambda warmup ping, Vercel Analytics
  index.css, App.css    # Global styles
  components/
    DesktopSplit.jsx    # Desktop layout: fixed hero on the left, scrolling content on the right
    FloatingNav.jsx     # Ask bar with the liquid hover nav
    Chatbot.jsx         # AI chat UI (lazy-loaded), calls the chat endpoint
    MobileLayout.jsx    # Mobile-only layout
    BentoCard, ProjectCard, SkillCard, CertCard, StatusCard, Modal, BottomSheet,
    CustomCursor, ImageWithSkeleton, TypingAnimation
    ui/                 # shadcn primitives (badge, button, dialog, input, sheet)
  sections/             # Hero, Projects, Skills, Certifications, About, Contact
  hooks/                # useCursorSpotlight, useInfiniteScroll, useScrollReveal
  context/
    DarkModeContext.jsx # Dark mode provider
  lib/utils.js          # cn() helper
  utils/
    data.js             # SINGLE SOURCE OF TRUTH — all portfolio content
    constants.js, iconMap.js
public/
  images/               # PNG/JPG originals with .webp variants
  Vince_Carl_Viana_Resume.pdf
.github/workflows/
  deploy.yml            # Manual only: AWS S3 + CloudFront deploy (dormant)
```

## Key Behaviors

**data.js is the source of truth.** All portfolio content (projects, skills, certs, hero, contact) lives in `src/utils/data.js`. Both the UI and the AI chatbot pull from it.

**Chatbot:** `Chatbot.jsx` posts to `/api/chat`. `api/chat.js` imports `systemPrompt` from `scripts/system-prompt.js`, which builds the prompt from `data.js`, so the bot updates with every deploy. Chatbot behavior text and `TOP_PROJECT_TITLES` live in `scripts/system-prompt.js`.

**Chat endpoint selection:** `Chatbot.jsx` posts to `VITE_API_URL` if set, otherwise to `/api/chat`. Leave `VITE_API_URL` unset on Vercel.

## Environment Variables

| Variable | Where | Purpose |
|---|---|---|
| `OPENAI_API_KEY` | Vercel project settings, and `.env.local` for local testing | OpenAI key used by `api/chat.js` |
| `VITE_API_URL` | Only for the AWS option | Lambda endpoint URL. Leave unset on Vercel |

See `.env.example` for a template.

## Local Development

```bash
npm install
npm run dev
```

`npm run dev` serves the site only. Vite does not run `api/chat.js`, so the chatbot needs the Vercel CLI (`npx vercel dev`) with `OPENAI_API_KEY` in `.env.local`. Make sure `VITE_API_URL` is not set in `.env`, or the chat will call a dead endpoint.

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Vite dev server |
| `npm run build` | Generate `prompt.json`, then build to `dist/` |
| `npm run generate-prompt` | Regenerate `prompt.json` only |
| `npm run preview` | Preview the production build |
| `npm run lint` | ESLint |

## Deploy

Vercel builds every push to `main` with `npm run build` and serves `dist/` plus the `api/` function. Setup, once:

1. Import the GitHub repo in Vercel (framework preset: Vite).
2. Add `OPENAI_API_KEY` under Settings > Environment Variables. Do not set `VITE_API_URL`.
3. Add `vinceviana.com` and `www.vinceviana.com` under Settings > Domains and create the DNS records Vercel shows at the domain registrar (Hostinger).

`vercel.json` also redirects `vinceviana.site` to `vinceviana.com`.

## Hosting history

The site ran on AWS from late 2026: S3 + CloudFront for the site, API Gateway + Lambda for the chatbot, and `.github/workflows/deploy.yml` to deploy. The AWS account was closed on 2026-12-07 when its 6 month Free Plan ended, so hosting moved to Vercel.

`deploy.yml` now runs only when started by hand. To use AWS again you need a working AWS account, an S3 bucket, a CloudFront distribution, an ACM certificate, and the GitHub secrets `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY` and `VITE_API_URL`. The Lambda source was never stored in this repo, but `api/chat.js` can be ported to one.

## Adding/Updating Content

**Edit `src/utils/data.js` only.** The UI and chatbot both update automatically on next deploy.

To change which projects the chatbot leads with, edit `TOP_PROJECT_TITLES` in `scripts/system-prompt.js`.

To preview the generated chatbot prompt locally:
```bash
npm run generate-prompt
# writes prompt.json and .env.generated to project root (both generated, don't edit)
```

## Other Docs

`AI_CHATBOT_GUIDE.md`, `RATE_LIMITING.md`, `MODERN_CHATBOT_FEATURES.md` and `SETUP_COMPLETE.md` were written for the original Vercel-based chatbot setup and may not match the current code exactly.

## Author

Vince Carl Viaña — vincecvviana@gmail.com — [GitHub @ItsyBinsy](https://github.com/ItsyBinsy)
