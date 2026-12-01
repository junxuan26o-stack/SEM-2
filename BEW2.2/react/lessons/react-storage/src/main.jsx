import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import StorageExample from './Example/StorageExample.jsx'
import LocalStorageExample from './Example/LocalStorageExample.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LocalStorageExample />
  </StrictMode>,
)
