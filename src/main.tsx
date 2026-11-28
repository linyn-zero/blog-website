import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { initUmami } from './lib/analytics'
import './styles/tokens.css'
import './index.css'

initUmami()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
