// The inline script in index.html applies the same choice before the first paint.
const STORAGE_KEY = 'theme'
const darkQuery = '(prefers-color-scheme: dark)'

const deviceTheme = () => (window.matchMedia(darkQuery).matches ? 'dark' : 'light')

function storedTheme() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return stored === 'light' || stored === 'dark' ? stored : null
  } catch {
    return null
  }
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme
  window.dispatchEvent(new CustomEvent('themechange'))
}

export const currentTheme = () => document.documentElement.dataset.theme || 'light'

// Going back to the device's own theme clears the saved choice, so the site
// follows the device again.
export function toggleTheme() {
  const next = currentTheme() === 'dark' ? 'light' : 'dark'
  try {
    if (next === deviceTheme()) window.localStorage.removeItem(STORAGE_KEY)
    else window.localStorage.setItem(STORAGE_KEY, next)
  } catch {
    // Storage can be blocked. The choice then lasts until the page is reloaded.
  }
  applyTheme(next)
}

export function followTheme() {
  const update = () => applyTheme(storedTheme() || deviceTheme())
  const query = window.matchMedia(darkQuery)
  query.addEventListener('change', update)
  window.addEventListener('storage', update)
  return () => {
    query.removeEventListener('change', update)
    window.removeEventListener('storage', update)
  }
}
