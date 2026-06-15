# vcvv-portfolio

Personal portfolio website for Vince Carl Viaña — Full-Stack Developer.

## Stack

| Layer | Tech |
|---|---|
| Frontend | React 19, Vite 7, Tailwind CSS v4, Framer Motion v12 |
| Scroll | Lenis smooth scroll |
| Icons | Lucide React, React Icons |
| Chatbot backend | AWS Lambda (Node.js ESM), OpenAI GPT-4o-mini |
| Hosting | AWS S3 + CloudFront |
| CI/CD | GitHub Actions |

## Project Structure

```
src/
  App.jsx               # Desktop layout root, hero scroll animation
  main.jsx              # Lenis setup, Lambda warmup ping
  index.css             # Global styles, blob-breathe keyframe
  components/
    FloatingNav.jsx     # Slime-blob nav with idle breathing animation
    ChatBot.jsx         # AI chat UI, calls Lambda endpoint
    MobileLayout.jsx    # Mobile-only layout
  sections/
    Hero.jsx            # Hero panel (static title, staggered name reveal)
    Projects.jsx        # Project cards
    Skills.jsx          # Skill categories
    Certifications.jsx  # Cert cards
    About.jsx           # About section
    Contact.jsx         # Contact links
  utils/
    data.js             # SINGLE SOURCE OF TRUTH — all portfolio content
  context/
    DarkModeContext.jsx # Dark mode provider
scripts/
  generate-prompt.js    # Reads data.js, writes prompt.json for Lambda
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

**Lambda warmup:** `main.jsx` pings the Lambda endpoint every 4 minutes to prevent cold-start 500s.

## Environment Variables

| Variable | Where | Purpose |
|---|---|---|
| `VITE_API_URL` | GitHub Secret + `.env.local` | Lambda endpoint URL |
| `OPENAI_API_KEY` | AWS Lambda env vars | OpenAI key (set directly in Lambda console) |
| `AWS_ACCESS_KEY_ID` | GitHub Secret | S3/CloudFront deploy |
| `AWS_SECRET_ACCESS_KEY` | GitHub Secret | S3/CloudFront deploy |

## Local Development

```bash
npm install
npm run dev
```

For the chatbot to work locally, create `.env.local`:
```
VITE_API_URL=https://3fubkoqlfh.execute-api.ap-southeast-1.amazonaws.com/default/portfolio-chatbot
```

## Deploy

Push to `main` — GitHub Actions handles everything:
1. Builds the site (`generate-prompt.js` runs as part of build)
2. Syncs `dist/` to S3 bucket `vinceviana-portfolio-465362303457-ap-southeast-1-an`
3. Uploads `prompt.json` to the same S3 bucket
4. Invalidates CloudFront distribution `ELC61YBNBYOQ3`

## Adding/Updating Content

**Edit `src/utils/data.js` only.** The UI and chatbot both update automatically on next deploy.

To preview the generated chatbot prompt locally:
```bash
npm run generate-prompt
# writes prompt.json and .env.generated to project root
```

## Author

Vince Carl Viaña — vincecvviana@gmail.com — [GitHub @ItsyBinsy](https://github.com/ItsyBinsy)
