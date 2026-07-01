import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label="Переключить тему">
      <span className="theme-toggle-track">
        <span className="theme-toggle-thumb">{isDark ? <Moon size={15} /> : <Sun size={15} />}</span>
      </span>
    </button>
  )
}
