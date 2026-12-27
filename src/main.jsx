import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Lenis from 'lenis'
import { Analytics } from '@vercel/analytics/react'
import '@fontsource-variable/instrument-sans'
import '@fontsource-variable/fraunces/full.css'
import '@fontsource/dm-mono/400.css'
import './index.css'
import App from './App.jsx'
import { DarkModeProvider } from './context/DarkModeContext'

// Lenis smooth scroll — runs outside React, global
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
})
window.__lenis = lenis

function raf(time) {
  lenis.raf(time)
  requestAnimationFrame(raf)
}
requestAnimationFrame(raf)

document.addEventListener('visibilitychange', () => {
  document.hidden ? lenis.stop() : lenis.start()
})

// Keep Lambda warm — ping every 4 minutes to prevent cold starts.
// Live site only, so local development and testing never spend the rate limit.
const apiUrl = import.meta.env.VITE_API_URL
const isLiveSite = ['vinceviana.com', 'www.vinceviana.com'].includes(window.location.hostname)
if (apiUrl && isLiveSite) {
  const warmup = () => fetch(apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: '__warmup__', history: [] }),
  }).catch(() => {})
  warmup()
  setInterval(warmup, 4 * 60 * 1000)
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <DarkModeProvider>
      <App />
      <Analytics />
    </DarkModeProvider>
  </StrictMode>,
)
