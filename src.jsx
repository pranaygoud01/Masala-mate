import React from 'react'
import {createRoot} from 'react-dom/client'
import '@fontsource/barlow/400.css'
import '@fontsource/barlow/600.css'
import '@fontsource/barlow/700.css'
import '@fontsource/barlow/800.css'
import './style.css'
import App from './src/App.jsx'

createRoot(document.getElementById('root')).render(<App/>)
