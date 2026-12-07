import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import RoutingSystem from './routes/index'
import { CssBaseline, ThemeProvider } from '@mui/material'
import theme from './config/theme'
import LayoutWrapper from './layout/LayoutWrapper'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <LayoutWrapper>
        <RoutingSystem />
      </LayoutWrapper>
    </ThemeProvider>
  </StrictMode>,
)
