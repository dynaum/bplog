import { createTheme, alpha, type Theme } from '@mui/material/styles'

const DISPLAY = '"Fraunces", Georgia, "Times New Roman", serif'
const BODY = '"Manrope", system-ui, -apple-system, "Segoe UI", sans-serif'

// Soft, layered shadows read as "expensive" — low opacity, two stacked layers,
// a close contact shadow plus a wider ambient one.
function softShadow(mode: 'light' | 'dark'): string {
  const c = mode === 'light' ? '20, 35, 60' : '0, 0, 0'
  const a = mode === 'light' ? 1 : 1.6
  return [
    `0 1px 2px rgba(${c}, ${0.06 * a})`,
    `0 8px 24px -8px rgba(${c}, ${0.12 * a})`,
    `0 24px 48px -24px rgba(${c}, ${0.14 * a})`,
  ].join(', ')
}

export function buildTheme(mode: 'light' | 'dark'): Theme {
  const isLight = mode === 'light'

  const primaryMain = isLight ? '#1565c0' : '#7fb2f0'
  const secondaryMain = isLight ? '#0f766e' : '#5fd2c8'
  const bgDefault = isLight ? '#eef2f8' : '#0d1117'
  const paper = isLight ? '#ffffff' : '#161d27'
  const textPrimary = isLight ? '#172230' : '#e9eef5'
  const textSecondary = isLight ? '#586675' : '#9db0c4'
  const divider = isLight ? alpha('#1c2a3a', 0.1) : alpha('#9db0c4', 0.16)

  return createTheme({
    palette: {
      mode,
      primary: { main: primaryMain, contrastText: isLight ? '#ffffff' : '#07131f' },
      secondary: { main: secondaryMain },
      background: { default: bgDefault, paper },
      text: { primary: textPrimary, secondary: textSecondary },
      divider,
      contrastThreshold: 4.5,
    },
    shape: { borderRadius: 18 },
    typography: {
      fontFamily: BODY,
      h1: { fontFamily: DISPLAY, fontWeight: 600, letterSpacing: '-0.02em' },
      h2: { fontFamily: DISPLAY, fontWeight: 600, letterSpacing: '-0.02em' },
      h3: { fontFamily: DISPLAY, fontWeight: 600, letterSpacing: '-0.015em' },
      h4: { fontFamily: DISPLAY, fontWeight: 600, letterSpacing: '-0.015em' },
      h5: { fontFamily: DISPLAY, fontWeight: 600, letterSpacing: '-0.01em' },
      h6: { fontFamily: DISPLAY, fontWeight: 600, letterSpacing: '-0.01em' },
      overline: { fontWeight: 700, letterSpacing: '0.12em' },
      button: { fontFamily: BODY, fontWeight: 700, letterSpacing: '0.01em' },
      subtitle1: { fontWeight: 600 },
      subtitle2: { fontWeight: 700, letterSpacing: '0.01em' },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          html: { WebkitFontSmoothing: 'antialiased', MozOsxFontSmoothing: 'grayscale' },
          body: {
            minHeight: '100dvh',
            backgroundColor: bgDefault,
            // Subtle dual-source radial mesh for atmosphere; stays well behind
            // card surfaces so text contrast is unaffected.
            backgroundImage: isLight
              ? `radial-gradient(1200px 600px at 12% -8%, ${alpha('#1565c0', 0.1)}, transparent 60%),
                 radial-gradient(1000px 560px at 100% 0%, ${alpha('#0f766e', 0.08)}, transparent 55%)`
              : `radial-gradient(1200px 620px at 10% -10%, ${alpha('#1d4e8f', 0.5)}, transparent 60%),
                 radial-gradient(1000px 560px at 100% 0%, ${alpha('#0f5f59', 0.32)}, transparent 55%)`,
            backgroundAttachment: 'fixed',
          },
          '::selection': { backgroundColor: alpha(primaryMain, 0.24) },
          '@keyframes bplogRise': {
            from: { opacity: 0, transform: 'translateY(10px)' },
            to: { opacity: 1, transform: 'translateY(0)' },
          },
          '*::-webkit-scrollbar': { width: 10, height: 10 },
          '*::-webkit-scrollbar-thumb': {
            backgroundColor: alpha(textSecondary, 0.35),
            borderRadius: 8,
            border: `2px solid transparent`,
            backgroundClip: 'content-box',
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: { backgroundImage: 'none' },
        },
      },
      MuiCard: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: {
            borderRadius: 22,
            border: `1px solid ${divider}`,
            boxShadow: softShadow(mode),
            backgroundImage: 'none',
          },
        },
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: {
            minHeight: 46,
            borderRadius: 999,
            textTransform: 'none',
            paddingInline: 22,
            transition: 'transform .18s cubic-bezier(.2,.8,.2,1), box-shadow .18s, background-color .18s',
            '@media (prefers-reduced-motion: no-preference)': {
              '&:active': { transform: 'scale(.97)' },
            },
          },
          contained: {
            boxShadow: `0 8px 20px -8px ${alpha(primaryMain, 0.6)}`,
            '&:hover': { boxShadow: `0 12px 26px -8px ${alpha(primaryMain, 0.7)}` },
          },
        },
      },
      MuiToggleButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            fontWeight: 700,
            borderRadius: 999,
            transition: 'background-color .18s, color .18s',
          },
        },
      },
      MuiToggleButtonGroup: {
        styleOverrides: {
          root: { gap: 6, '& .MuiToggleButtonGroup-grouped': { borderRadius: 999, border: `1px solid ${divider}` } },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: { fontWeight: 700, borderRadius: 10 },
          outlined: { borderColor: divider },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: 14,
            transition: 'box-shadow .18s',
            '&.Mui-focused': { boxShadow: `0 0 0 4px ${alpha(primaryMain, 0.16)}` },
          },
        },
      },
      MuiAlert: {
        styleOverrides: {
          root: { borderRadius: 16, border: `1px solid ${divider}` },
        },
      },
      MuiBottomNavigation: {
        styleOverrides: {
          root: { height: 68, backgroundColor: 'transparent' },
        },
      },
      MuiBottomNavigationAction: {
        styleOverrides: {
          root: {
            transition: 'color .18s',
            '& .MuiBottomNavigationAction-label': { fontWeight: 600, letterSpacing: '0.01em' },
            '&.Mui-selected .MuiSvgIcon-root': { transform: 'translateY(-1px) scale(1.06)' },
          },
        },
      },
    },
  })
}
