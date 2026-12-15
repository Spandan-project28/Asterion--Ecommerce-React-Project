
import { createRoot } from 'react-dom/client'
import './index.css'
import AppRoutes from './routes/AppRoutes.jsx'
import { ContextProvider } from './contexts/MyContext.jsx'

createRoot(document.getElementById('root')).render(
  
    <ContextProvider>
        <AppRoutes/>
    </ContextProvider>
  
)
