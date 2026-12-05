import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import RoutingSystem from './routes/index'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <RoutingSystem/>
  </StrictMode>,
)
