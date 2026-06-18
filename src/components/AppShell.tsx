import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Box, BottomNavigation, BottomNavigationAction, Paper } from '@mui/material'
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
    <Box sx={{ pb: 9, minHeight: '100dvh' }}>
      <Box component="main" sx={{ maxWidth: 720, mx: 'auto', px: 2, py: 2 }}>
        <Outlet />
      </Box>
      <Paper component="nav" sx={{ position: 'fixed', bottom: 0, left: 0, right: 0 }} elevation={3}>
        <BottomNavigation
          showLabels
          value={current}
          onChange={(_, value) => navigate(value)}
          sx={{ maxWidth: 720, mx: 'auto' }}
        >
          {TABS.map((t) => (
            <BottomNavigationAction key={t.value} label={t.label} value={t.value} icon={t.icon} />
          ))}
        </BottomNavigation>
      </Paper>
    </Box>
  )
}
