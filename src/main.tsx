import '@fontsource-variable/bitter/wght.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App.tsx'
import { assetUrl } from './assets/index.tsx'
import { GameProvider } from './core/store.tsx'
import './styles.css'
import './theme.css'
// Tam adres: göreli adres CSS dosyasının klasörüne göre çözülür ve yayında bozulur
for (const id of ['ui_desk', 'ui_board']) document.documentElement.style.setProperty(`--${id}`, `url("${new URL(assetUrl(id)!, document.baseURI).href}")`)
createRoot(document.getElementById('root')!).render(<StrictMode><GameProvider><App /></GameProvider></StrictMode>)
