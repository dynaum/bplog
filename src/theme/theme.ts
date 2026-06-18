import { createTheme, type Theme } from '@mui/material/styles'

export function buildTheme(mode: 'light' | 'dark'): Theme {
  return createTheme({
    palette: {
      mode,
      primary: { main: '#1565c0' },
      contrastThreshold: 4.5,
    },
    shape: { borderRadius: 16 },
    typography: {
      fontFamily: 'Roboto, system-ui, sans-serif',
    },
    components: {
      MuiButton: {
        defaultProps: { disableElevation: false },
        styleOverrides: { root: { minHeight: 44, textTransform: 'none' } },
      },
    },
  })
}
