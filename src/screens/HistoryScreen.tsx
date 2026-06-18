import { useState } from 'react'
import {
  List, Typography, Stack, Dialog, DialogTitle, DialogContent, DialogActions, Button,
} from '@mui/material'
import { useReadings } from '../store/useReadings'
import { ReadingListItem } from '../components/ReadingListItem'
import { ReadingForm } from '../components/ReadingForm'
import type { Reading } from '../lib/types'

export function HistoryScreen() {
  const { readings, update, remove } = useReadings()
  const [editing, setEditing] = useState<Reading | null>(null)
  const [deleting, setDeleting] = useState<Reading | null>(null)
  const ordered = [...readings].reverse()

  if (readings.length === 0) {
    return (
      <Stack spacing={1}>
        <Typography variant="h5" component="h1">History</Typography>
        <Typography color="text.secondary">No readings yet. Log your first one on the Log tab.</Typography>
      </Stack>
    )
  }

  return (
    <Stack spacing={1}>
      <Typography variant="h5" component="h1">History</Typography>
      <List>
        {ordered.map((r) => (
          <ReadingListItem key={r.id} reading={r} onEdit={setEditing} onDelete={setDeleting} />
        ))}
      </List>

      <Dialog open={editing !== null} onClose={() => setEditing(null)} fullWidth>
        <DialogTitle>Edit reading</DialogTitle>
        <DialogContent>
          {editing && (
            <ReadingForm
              initial={editing}
              submitLabel="Save changes"
              onSubmit={async (r) => {
                await update(r)
                setEditing(null)
              }}
            />
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={deleting !== null} onClose={() => setDeleting(null)}>
        <DialogTitle>Delete this reading?</DialogTitle>
        <DialogActions>
          <Button onClick={() => setDeleting(null)}>Cancel</Button>
          <Button
            color="error" variant="contained"
            onClick={async () => {
              if (deleting) await remove(deleting.id)
              setDeleting(null)
            }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Stack>
  )
}
