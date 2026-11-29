import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import './marketing/styles/marketing.css'
import './marketing/styles/frame.css'
import { captureAttribution } from './marketing/lib/attribution'
import { capturePartnerRef } from './marketing/lib/partnerRef'
import { capturePrerenderSnapshot } from './marketing/lib/prerenderSnapshot'
import { captureInternalFlag } from './marketing/lib/tracking/consent'
import { captureTouches } from './marketing/lib/tracking/touch'

// Marketing site defaults to light, never flash OS dark / body #000 on refresh
const initializeTheme = () => {
  const storedTheme = localStorage.getItem('theme')
  const theme = storedTheme === 'dark' || storedTheme === 'light' ? storedTheme : 'light'
  document.documentElement.classList.remove('light', 'dark')
  document.documentElement.classList.add(theme)
}

initializeTheme()
// ?te_internal=1 marks our own browsers before anything is counted.
captureInternalFlag()
// First and last touch (te_ft): consent-aware, see lib/tracking/touch.ts.
captureTouches()
captureAttribution()
// Partner links (?via=code&vl=slug). Separate from te_attr so UTMs never overwrite it.
capturePartnerRef()

const rootEl = document.getElementById('root')!
// Before createRoot wipes it: AppErrorBoundary restores this if a lazy chunk fails.
capturePrerenderSnapshot(rootEl)

ReactDOM.createRoot(rootEl).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
