import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'katex/dist/katex.min.css'
import App from './App.jsx'
import MainConsole from './Game play/High School game play/Main console/Main console.jsx'

// Dev shortcut: /?console renders the High School Teacher Main Console directly.
const showConsole = new URLSearchParams(window.location.search).has('console')

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {showConsole ? <MainConsole onExit={() => { window.location.search = '' }} /> : <App />}
  </StrictMode>,
)
