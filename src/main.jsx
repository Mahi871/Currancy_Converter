import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AppLayout from './AppLayout.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { FavoritesProvider } from './context/FavoritesContext.jsx'
import { AlertsProvider } from './context/AlertsContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <FavoritesProvider>
        <AlertsProvider>
          <AppLayout />
        </AlertsProvider>
      </FavoritesProvider>
    </ThemeProvider>
  </StrictMode>,
)
