import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Login from './register/login.jsx'
import Register from './register/register.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import Layout from './layout/layout.jsx'
import Products from './pages/Products.jsx'
import Update from './pages/Update.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    <App/>
  </StrictMode>,
)
