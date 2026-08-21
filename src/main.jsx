import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import { CartProvider } from './context/CartContext' // ১. সঠিক পাথ ও CartProvider ইম্পোর্ট
import { CartProvider } from './componets/context/CartContext' // componets যোগ করা হয়েছে
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <CartProvider>
        <App />
      </CartProvider>
    </BrowserRouter>
  </StrictMode>
)
