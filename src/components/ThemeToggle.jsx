import { useEffect, useState } from 'react'
import { currentTheme, toggleTheme } from '../theme.js'

const MOON = <path d="M19.5 14.2A8 8 0 0 1 9.8 4.5a8 8 0 1 0 9.7 9.7z" />
const SUN = <><circle cx="12" cy="12" r="4" /><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" /></>

export default function ThemeToggle() {
  const [dark, setDark] = useState(false)
  useEffect(() => {
    const update = () => setDark(currentTheme() === 'dark')
    update()
    window.addEventListener('themechange', update)
    return () => window.removeEventListener('themechange', update)
  }, [])

  return (
    <button
      className="theme-toggle"
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="Dark theme"
      title={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      onClick={toggleTheme}
    >
      <span className="theme-toggle-knob"><svg viewBox="0 0 24 24" aria-hidden="true">{dark ? MOON : SUN}</svg></span>
    </button>
  )
}
