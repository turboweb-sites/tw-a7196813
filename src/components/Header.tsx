import { useState, useEffect } from 'react'
import * as LucideIcons from 'lucide-react'

const Menu = LucideIcons.Menu
const X = LucideIcons.X
const Coffee = LucideIcons.Coffee

interface HeaderProps {
  currentPage: string
  setCurrentPage: (page: string) => void
}

export default function Header({ currentPage, setCurrentPage }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(typeof window !== 'undefined' && window.scrollY > 20)
    }
    
    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', handleScroll)
      return () => window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const navItems = [
    { id: 'home', label: 'Главная' },
    { id: 'menu', label: 'Меню' },
    { id: 'contact', label: 'Контакты' },
  ]

  return (
    <header 
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg' 
          : 'bg-gradient-to-r from-amber-900 via-amber-800 to-amber-900 text-white'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <button 
            onClick={() => { setCurrentPage('home'); setIsOpen(false); }}
            className="flex items-center gap-3 group transition-transform hover:scale-105"
          >
            <div className={`p-2 rounded-xl transition-all ${
              scrolled 
                ? 'bg-amber-100 text-amber-900' 
                : 'bg-white/10 backdrop-blur-sm'
            }`}>
              <Coffee className="w-7 h-7" />
            </div>
            <div>
              <div className={`text-2xl font-bold tracking-tight ${
                scrolled ? 'text-amber-900' : 'text-white'
              }`}>
                Кофейня "Уют"
              </div>
              <div className={`text-xs tracking-widest ${
                scrolled ? 'text-amber-700' : 'text-amber-200'
              }`}>
                COFFEE & ATMOSPHERE
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`px-6 py-2.5 rounded-xl font-medium transition-all duration-300 ${
                  currentPage === item.id
                    ? scrolled
                      ? 'bg-amber-900 text-white shadow-lg'
                      : 'bg-white text-amber-900 shadow-lg'
                    : scrolled
                    ? 'text-gray-700 hover:bg-amber-50'
                    : 'text-white/90 hover:bg-white/10 backdrop-blur-sm'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden p-2 rounded-xl transition-colors ${
              scrolled 
                ? 'text-gray-700 hover:bg-amber-50' 
                : 'text-white hover:bg-white/10'
            }`}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className={`md:hidden pb-6 ${scrolled ? '' : 'border-t border-white/10'}`}>
            <div className="flex flex-col gap-2 pt-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentPage(item.id)
                    setIsOpen(false)
                  }}
                  className={`text-left px-6 py-3 rounded-xl font-medium transition-all ${
                    currentPage === item.id
                      ? scrolled
                        ? 'bg-amber-900 text-white'
                        : 'bg-white text-amber-900'
                      : scrolled
                      ? 'text-gray-700 hover:bg-amber-50'
                      : 'text-white/90 hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}