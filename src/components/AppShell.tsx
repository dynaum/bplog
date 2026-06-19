import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Box, BottomNavigation, BottomNavigationAction, Paper, Typography } from '@mui/material'
import { alpha } from '@mui/material/styles'
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded'
import MonitorHeartIcon from '@mui/icons-material/MonitorHeart'
import HistoryIcon from '@mui/icons-material/History'
import ShowChartIcon from '@mui/icons-material/ShowChart'
import MoreHorizIcon from '@mui/icons-material/MoreHoriz'

const TABS = [
  { label: 'Log', value: '/', icon: <MonitorHeartIcon /> },
  { label: 'History', value: '/history', icon: <HistoryIcon /> },
  { label: 'Trends', value: '/trends', icon: <ShowChartIcon /> },
  { label: 'More', value: '/more', icon: <MoreHorizIcon /> },
]

export function AppShell() {
  const location = useLocation()
  const navigate = useNavigate()
  const current = TABS.some((t) => t.value === location.pathname) ? location.pathname : '/'

  return (
    <Box sx={{ pb: 12, minHeight: '100dvh' }}>
      <Box
        component="header"
        sx={{
          maxWidth: 720,
          mx: 'auto',
          px: 2.5,
          pt: 'calc(env(safe-area-inset-top) + 18px)',
          pb: 1,
          display: 'flex',
          alignItems: 'center',
          gap: 1.1,
        }}
      >
        <Box
          aria-hidden
          sx={{
            width: 34,
            height: 34,
            borderRadius: '12px',
            display: 'grid',
            placeItems: 'center',
            color: 'primary.contrastText',
            background: (t) =>
              `linear-gradient(140deg, ${t.palette.primary.main}, ${alpha(t.palette.secondary.main, 0.92)})`,
            boxShadow: (t) => `0 8px 18px -8px ${alpha(t.palette.primary.main, 0.6)}`,
          }}
        >
          <FavoriteRoundedIcon sx={{ fontSize: 19 }} />
        </Box>
        <Typography
          variant="h5"
          component="span"
          sx={{ fontWeight: 600, letterSpacing: '-0.02em', lineHeight: 1 }}
        >
          bplog
        </Typography>
      </Box>

      <Box
        component="main"
        sx={{
          maxWidth: 720,
          mx: 'auto',
          px: 2,
          py: 1.5,
          '@media (prefers-reduced-motion: no-preference)': {
            animation: 'bplogRise .5s cubic-bezier(.2,.8,.2,1) both',
          },
        }}
      >
        <Outlet />
      </Box>

      <Box
        sx={{
          position: 'fixed',
          left: 0,
          right: 0,
          bottom: 0,
          display: 'flex',
          justifyContent: 'center',
          px: 1.5,
          pb: 'calc(env(safe-area-inset-bottom) + 12px)',
          pointerEvents: 'none',
        }}
      >
        <Paper
          component="nav"
          elevation={0}
          sx={{
            pointerEvents: 'auto',
            width: '100%',
            maxWidth: 460,
            borderRadius: 999,
            border: (t) => `1px solid ${t.palette.divider}`,
            backgroundColor: (t) => alpha(t.palette.background.paper, 0.82),
            backdropFilter: 'blur(16px) saturate(180%)',
            boxShadow: (t) =>
              `0 10px 30px -10px ${alpha(t.palette.mode === 'light' ? '#0e1b2e' : '#000000', 0.4)}`,
            overflow: 'hidden',
          }}
        >
          <BottomNavigation
            showLabels
            value={current}
            onChange={(_, value) => navigate(value)}
            sx={{ backgroundColor: 'transparent' }}
          >
            {TABS.map((t) => (
              <BottomNavigationAction key={t.value} label={t.label} value={t.value} icon={t.icon} />
            ))}
          </BottomNavigation>
        </Paper>
      </Box>
    </Box>
  )
}
