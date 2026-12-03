import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import QueueProvider from './context/QueueProvider'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueueProvider>
      <App />
    </QueueProvider>
  </StrictMode>,
)
