import { Link as RouterLink } from 'react-router-dom'
import { List, ListItemButton, ListItemIcon, ListItemText, Typography, Stack } from '@mui/material'
import DescriptionIcon from '@mui/icons-material/Description'

export function MoreScreen() {
  return (
    <Stack spacing={2}>
      <Typography variant="h5" component="h1">More</Typography>
      <List>
        <ListItemButton component={RouterLink} to="/report">
          <ListItemIcon><DescriptionIcon /></ListItemIcon>
          <ListItemText primary="Doctor report" secondary="Printable summary and full table" />
        </ListItemButton>
      </List>
    </Stack>
  )
}
