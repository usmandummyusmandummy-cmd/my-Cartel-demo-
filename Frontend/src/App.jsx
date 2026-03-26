import React from 'react'
import { useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import AppRoutes from './routes/AppRoutes'
import ScrollToTop from './components/ScrollToTop'

function App() {
  const location = useLocation();
  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup' || location.pathname === '/forgot-password';

  return (
    <div className={`min-h-screen bg-gray-100 ${!isAuthPage ? 'pt-[81.27px]' : ''}`}>
      {!isAuthPage && <Navbar />}
      <ScrollToTop />
      <AppRoutes />
    </div>
  )
}

export default App