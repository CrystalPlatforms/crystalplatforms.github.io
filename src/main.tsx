import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
// Font ABeeZee — self-hosted z naszej domeny (bundle Vite), zero requestów do CDN.
import '@fontsource/abeezee/latin-400.css'
import '@fontsource/abeezee/latin-400-italic.css'
// Stylesheet Creu (tokeny + komponenty) — jeden import na starcie aplikacji.
import '@crystalplatforms/creu/creu.css'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
