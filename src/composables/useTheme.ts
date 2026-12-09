import { computed, ref } from 'vue'

export type ThemeMode = 'light' | 'dark'

const STORAGE_KEY = 'portfolio-theme'

function resolveInitialTheme(): ThemeMode {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-theme')
    if (attr === 'light' || attr === 'dark') {
      return attr
    }
  }

  if (typeof window !== 'undefined') {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (saved === 'light' || saved === 'dark') {
        return saved
      }
    } catch {
      // Ignore storage access restrictions
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }

  return 'dark'
}

const theme = ref<ThemeMode>(resolveInitialTheme())
let listenerBound = false

function applyTheme(next: ThemeMode, persist = true): void {
  theme.value = next
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', next)
  }
  if (persist && typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Ignore storage access restrictions
    }
  }
}

export function useTheme() {
  if (!listenerBound && typeof window !== 'undefined') {
    listenerBound = true
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    media.addEventListener('change', (event) => {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY)
        if (saved !== 'light' && saved !== 'dark') {
          applyTheme(event.matches ? 'dark' : 'light', false)
        }
      } catch {
        applyTheme(event.matches ? 'dark' : 'light', false)
      }
    })
  }

  const isDark = computed(() => theme.value === 'dark')

  function toggleTheme(): void {
    applyTheme(isDark.value ? 'light' : 'dark', true)
  }

  function setTheme(mode: ThemeMode): void {
    applyTheme(mode, true)
  }

  return {
    theme,
    isDark,
    toggleTheme,
    setTheme,
  }
}
