import { useContext } from 'react'
import { ToggleButton, ToggleButtonGroup, Stack, Typography } from '@mui/material'
import { ThemeModeContext } from '../theme/ThemeModeProvider'

export function ThemeToggle() {
  const { mode, setMode } = useContext(ThemeModeContext)
  return (
    <Stack spacing={1}>
      <Typography variant="subtitle1">Appearance</Typography>
      <ToggleButtonGroup
        exclusive value={mode} aria-label="Theme"
        onChange={(_, v) => v && setMode(v)}
      >
        <ToggleButton value="system" aria-label="System">System</ToggleButton>
        <ToggleButton value="light" aria-label="Light">Light</ToggleButton>
        <ToggleButton value="dark" aria-label="Dark">Dark</ToggleButton>
      </ToggleButtonGroup>
    </Stack>
  )
}
