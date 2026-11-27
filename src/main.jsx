import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import PaginaProdutos from './PaginaProdutos'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/^\/produtos\/?$/.test(window.location.pathname) ? <PaginaProdutos /> : <App />}
  </React.StrictMode>,
)
