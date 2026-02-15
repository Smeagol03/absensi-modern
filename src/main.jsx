import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "@appwrite.io/pink-icons";
import { Providers } from './app/providers'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Providers />
  </StrictMode>,
)
