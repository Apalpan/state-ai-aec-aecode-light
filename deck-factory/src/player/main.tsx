import React from 'react'
import { createRoot } from 'react-dom/client'
import { Presenter } from './Presenter'

const el = document.getElementById('root')
if (el) createRoot(el).render(<React.StrictMode><Presenter /></React.StrictMode>)
