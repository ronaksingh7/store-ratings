import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AppRoutes from './routes/AppRoutes'

const root = document.getElementById('root')!
document.documentElement.classList.add('dark')
createRoot(root).render(
  <StrictMode>
    <AppRoutes />
  </StrictMode>,
)
