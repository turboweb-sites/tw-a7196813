import { useState, useEffect } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Contact from './pages/Contact'

export default function App() {
  const [currentPage, setCurrentPage] = useState('home')

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0)
    }
  }, [currentPage])

  return (
    <div className="min-h-screen flex flex-col bg-amber-50">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      <main className="flex-grow">
        {currentPage === 'home' && <Home onNavigate={setCurrentPage} />}
        {currentPage === 'menu' && <Menu onNavigate={setCurrentPage} />}
        {currentPage === 'contact' && <Contact onNavigate={setCurrentPage} />}
      </main>
      
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  )
}