import { useEffect, useMemo, useState, createContext, type ReactNode } from 'react'
import { ThemeProvider, CssBaseline, useMediaQuery } from '@mui/material'
import { buildTheme } from './theme'
import { getSetting, setSetting } from '../lib/db'

type Mode = 'system' | 'light' | 'dark'

export const ThemeModeContext = createContext<{ mode: Mode; setMode: (m: Mode) => void }>({
  mode: 'system',
  setMode: () => {},
})

export function ThemeModeProvider({ children }: { children: ReactNode }) {
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)')
  const [mode, setModeState] = useState<Mode>('system')

  useEffect(() => {
    getSetting<Mode>('theme', 'system').then(setModeState).catch(() => {})
  }, [])

  const setMode = (m: Mode) => {
    setModeState(m)
    void setSetting('theme', m)
  }

  const resolved = mode === 'system' ? (prefersDark ? 'dark' : 'light') : mode
  const theme = useMemo(() => buildTheme(resolved), [resolved])

  return (
    <ThemeModeContext.Provider value={{ mode, setMode }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeModeContext.Provider>
  )
}
