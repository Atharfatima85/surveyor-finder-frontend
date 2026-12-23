import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { Toaster } from 'sonner'
import App from './App'
import './index.css'
import './App.css'
import SessionProvider from './session/SessionProvider'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <SessionProvider>
        <App />
        <Toaster position="top-center" toastOptions={{ style: { fontFamily: 'inherit', fontSize: '1rem', color: 'var(--color-ink)' } }} />
      </SessionProvider>
    </BrowserRouter>
  </StrictMode>,
)
