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
| Chatbot backend (production) | AWS Lambda (Node.js ESM), OpenAI GPT-4o-mini |
| Chatbot backend (alternative) | Vercel serverless function in `api/chat.js` |
| Hosting | AWS S3 + CloudFront |
| Analytics | Vercel Analytics |
| CI/CD | GitHub Actions |

## Project Structure

```
api/
  chat.js               # Vercel serverless chatbot endpoint (in-memory rate limiting)
scripts/
  generate-prompt.js    # Writes prompt.json (+ .env.generated)
  system-prompt.js      # Builds the chatbot prompt from data.js (also imported by api/chat.js)
  convert-images.mjs    # One-off PNG/JPG -> WebP converter (needs `sharp`, not a dependency)
src/
  App.jsx               # Desktop layout root, hero scroll animation
  main.jsx              # Lenis setup, Lambda warmup ping, Vercel Analytics
  index.css, App.css    # Global styles
  components/
    FloatingNav.jsx     # Slime-blob nav with idle breathing animation
    Chatbot.jsx         # AI chat UI (lazy-loaded), calls the chat endpoint
    MobileLayout.jsx    # Mobile-only layout
    BentoCard, ProjectCard, SkillCard, CertCard, StatusCard, Modal, BottomSheet,
    CustomCursor, ImageWithSkeleton, TypingAnimation
    ui/                 # shadcn primitives (badge, button, dialog, input, sheet)
  sections/             # Hero, Projects, Skills, Certifications, About, Contact
  hooks/                # useCursorSpotlight, useInfiniteScroll, useManilaTime, useScrollReveal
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
  deploy.yml            # Build → S3 sync → upload prompt.json → CloudFront invalidate
```

## Key Behaviors

**data.js is the source of truth.** All portfolio content (projects, skills, certs, hero, contact) lives in `src/utils/data.js`. Both the UI and the AI chatbot pull from it.

**Chatbot auto-sync pipeline:**
1. `npm run build` runs `scripts/generate-prompt.js` first
2. Script reads `data.js` and writes `prompt.json` (full system prompt with all highlights)
3. GitHub Actions uploads `prompt.json` to S3
4. CloudFront serves it at `https://d346uyzvno67q.cloudfront.net/prompt.json`
5. Lambda fetches from that URL on each request — no env var size limit

The Lambda function's source is not in this repo; it is managed in the AWS console.

**Chat endpoint selection:** `Chatbot.jsx` posts to `VITE_API_URL` if set, otherwise falls back to `/api/chat` (the Vercel function).

**Lambda warmup:** when `VITE_API_URL` is set, `main.jsx` pings it every 4 minutes (`message: "__warmup__"`) to prevent cold-start 500s.

## Environment Variables

| Variable | Where | Purpose |
|---|---|---|
| `VITE_API_URL` | GitHub Secret + `.env.local` | Lambda endpoint URL (omit to use `/api/chat`) |
| `OPENAI_API_KEY` | AWS Lambda env vars (or Vercel, for `api/chat.js`) | OpenAI key |
| `AWS_ACCESS_KEY_ID` | GitHub Secret | S3/CloudFront deploy |
| `AWS_SECRET_ACCESS_KEY` | GitHub Secret | S3/CloudFront deploy |

See `.env.example` for a template.

## Local Development

```bash
npm install
npm run dev
```

For the chatbot to work locally, create `.env.local` with the Lambda endpoint:
```
VITE_API_URL=https://3fubkoqlfh.execute-api.ap-southeast-1.amazonaws.com/default/portfolio-chatbot
```

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Vite dev server |
| `npm run build` | Generate `prompt.json`, then build to `dist/` |
| `npm run generate-prompt` | Regenerate `prompt.json` only |
| `npm run preview` | Preview the production build |
| `npm run lint` | ESLint |

## Deploy

Push to `main` — GitHub Actions handles everything:
1. Builds the site (`generate-prompt.js` runs as part of build, Node 22)
2. Syncs `dist/` to S3 bucket `vinceviana-portfolio-465362303457-ap-southeast-1-an`
3. Uploads `prompt.json` to the same S3 bucket
4. Invalidates CloudFront distribution `ELC61YBNBYOQ3`

## Adding/Updating Content

**Edit `src/utils/data.js` only.** The UI and chatbot both update automatically on next deploy.

To change which projects the chatbot leads with, edit `TOP_PROJECT_TITLES` in `scripts/system-prompt.js`.

To preview the generated chatbot prompt locally:
```bash
npm run generate-prompt
# writes prompt.json and .env.generated to project root (both generated, don't edit)
```

## Other Docs

`AI_CHATBOT_GUIDE.md`, `RATE_LIMITING.md`, `MODERN_CHATBOT_FEATURES.md` and `SETUP_COMPLETE.md` were written for the original Vercel-based chatbot setup and may not reflect the current AWS Lambda production flow.

## Author

Vince Carl Viaña — vincecvviana@gmail.com — [GitHub @ItsyBinsy](https://github.com/ItsyBinsy)
