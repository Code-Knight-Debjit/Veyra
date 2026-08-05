import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Imported here, not from index.css — see the note in index.css and
// DESIGN.md: Tailwind v4 inlines @import'ed package CSS, which breaks the
// fontsource packages' relative woff2 URLs. JS imports let Vite fingerprint
// them correctly.
import '@fontsource/zilla-slab/400.css'
import '@fontsource/zilla-slab/600.css'
import '@fontsource/zilla-slab/700.css'
import '@fontsource-variable/archivo'
import '@fontsource/archivo-narrow/500.css'
import '@fontsource/archivo-narrow/600.css'

import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
