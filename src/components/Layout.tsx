import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { ThemeToggle } from './ThemeToggle'

const navItems = [
  { to: '/', label: 'Главная' },
  { to: '/gallery', label: 'Галерея продуктов' },
  { to: '/showcase', label: '3D демо' },
  { to: '/compare', label: 'Сравнение' },
  { to: '/about', label: 'О проекте' },
]

export const Layout = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  return (
    <div className="app-shell">
      <div className="aurora-bg" />
      <header className="navbar">
        <NavLink to="/" className="brand" onClick={() => setIsMenuOpen(false)}>
          <span className="brand-logo">
            <img src="/assets/kai-logo.png" alt="Логотип KAI" />
          </span>
          <span>Luxe360</span>
        </NavLink>

        <nav className="desktop-nav" aria-label="Основная навигация">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <ThemeToggle />
          <button className="menu-button" type="button" onClick={() => setIsMenuOpen((value) => !value)} aria-label="Открыть меню">
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.nav
            className="mobile-menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            aria-label="Мобильная навигация"
          >
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} onClick={() => setIsMenuOpen(false)}>
                {item.label}
              </NavLink>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        <Outlet key={location.pathname} />
      </AnimatePresence>

      <footer className="site-footer">
        <span>Luxe360 x KAI</span>
        <strong>Дизайн и разработка: Эльмашад</strong>
      </footer>
    </div>
  )
}
