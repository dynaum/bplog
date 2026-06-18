import { Link as RouterLink } from 'react-router-dom'
import { List, ListItemButton, ListItemIcon, ListItemText, Typography, Stack, Divider } from '@mui/material'
import DescriptionIcon from '@mui/icons-material/Description'
import { DataSettings } from '../components/DataSettings'
import { ThemeToggle } from '../components/ThemeToggle'

export function MoreScreen() {
  return (
    <Stack spacing={3}>
      <Typography variant="h5" component="h1">More</Typography>
      <List disablePadding>
        <ListItemButton component={RouterLink} to="/report">
          <ListItemIcon><DescriptionIcon /></ListItemIcon>
          <ListItemText primary="Doctor report" secondary="Printable summary and full table" />
        </ListItemButton>
      </List>
      <Divider />
      <ThemeToggle />
      <Divider />
      <DataSettings />
    </Stack>
  )
}
