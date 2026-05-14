import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const rootEl = document.getElementById('root')
if (!rootEl) {
  document.body.innerHTML =
    '<div style="padding:2rem;font:16px system-ui,sans-serif;max-width:36rem;line-height:1.5;color:#0f172a;background:#f8fafc">' +
    '<p style="margin:0 0 1rem;font-weight:700">Cannot start the app from this file alone.</p>' +
    '<p style="margin:0 0 1rem">Run <code style="background:#e2e8f0;padding:2px 8px;border-radius:4px">npm install</code> then <code style="background:#e2e8f0;padding:2px 8px;border-radius:4px">npm run dev</code> in the project folder, and open the <strong>localhost</strong> URL printed in the terminal.</p>' +
    '</div>'
} else {
  createRoot(rootEl).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
