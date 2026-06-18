import { useState, useRef } from 'react'
import {
  Button, Stack, Typography, Alert, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions,
} from '@mui/material'
import { useReadings } from '../store/useReadings'
import { serialize, parseBackup } from '../lib/exportImport'
import { downloadText } from '../lib/download'
import type { Reading } from '../lib/types'

export function DataSettings() {
  const { readings, replace, add } = useReadings()
  const fileInput = useRef<HTMLInputElement>(null)
  const [error, setError] = useState<string | null>(null)
  const [pendingImport, setPendingImport] = useState<Reading[] | null>(null)
  const [confirmClear, setConfirmClear] = useState(false)

  const handleExport = () => {
    const date = new Date().toISOString().slice(0, 10)
    downloadText(`bplog-backup-${date}.json`, serialize(readings, new Date().toISOString()))
  }

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null)
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const text = await file.text()
      setPendingImport(parseBackup(text))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not read this file.')
    } finally {
      e.target.value = ''
    }
  }

  const applyReplace = async () => {
    if (pendingImport) await replace(pendingImport)
    setPendingImport(null)
  }

  const applyMerge = async () => {
    if (pendingImport) {
      const existing = new Set(readings.map((r) => r.id))
      for (const r of pendingImport) if (!existing.has(r.id)) await add(r)
    }
    setPendingImport(null)
  }

  return (
    <Stack spacing={2}>
      <Typography variant="subtitle1">Your data</Typography>
      {error && <Alert severity="error" onClose={() => setError(null)}>{error}</Alert>}
      <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>
        <Button variant="outlined" onClick={handleExport} disabled={readings.length === 0}>Export</Button>
        <Button variant="outlined" onClick={() => fileInput.current?.click()}>Import</Button>
        <Button color="error" variant="outlined" onClick={() => setConfirmClear(true)} disabled={readings.length === 0}>
          Clear all data
        </Button>
        <input ref={fileInput} type="file" accept="application/json" hidden onChange={handleFile} aria-label="Import backup file" />
      </Stack>

      <Dialog open={pendingImport !== null} onClose={() => setPendingImport(null)}>
        <DialogTitle>Import {pendingImport?.length ?? 0} readings</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Replace overwrites everything currently stored. Merge adds new readings and keeps your existing ones.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setPendingImport(null)}>Cancel</Button>
          <Button onClick={applyMerge}>Merge</Button>
          <Button color="error" variant="contained" onClick={applyReplace}>Replace</Button>
        </DialogActions>
      </Dialog>

      <Dialog open={confirmClear} onClose={() => setConfirmClear(false)}>
        <DialogTitle>Delete all readings?</DialogTitle>
        <DialogContent>
          <DialogContentText>This cannot be undone. Export a backup first if you want to keep your data.</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmClear(false)}>Cancel</Button>
          <Button color="error" variant="contained" onClick={async () => { await replace([]); setConfirmClear(false) }}>
            Delete everything
          </Button>
        </DialogActions>
      </Dialog>
    </Stack>
  )
}
