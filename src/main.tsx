import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./assets/bootstrap/css/bootstrap.min.css";
import "./assets/bootstrap-icons/bootstrap-icons.css";
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
