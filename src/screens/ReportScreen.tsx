import { useMemo } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import {
  Box, Button, Stack, Typography, Table, TableBody, TableCell, TableHead, TableRow,
} from '@mui/material'
import PrintIcon from '@mui/icons-material/Print'
import { useReadings } from '../store/useReadings'
import { summarize } from '../lib/stats'
import { classify } from '../lib/categories'
import { SummaryStats } from '../components/SummaryStats'
import { TrendChart } from '../components/TrendChart'

export function ReportScreen() {
  const { readings } = useReadings()
  const summary = useMemo(() => summarize(readings), [readings])
  const ordered = [...readings].reverse()

  return (
    <Box sx={{ maxWidth: 900, mx: 'auto', p: 2 }}>
      <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }} className="no-print">
        <Button component={RouterLink} to="/more">Back</Button>
        <Button variant="contained" startIcon={<PrintIcon />} onClick={() => window.print()}>
          Print / Save as PDF
        </Button>
      </Stack>

      <Typography variant="h4" component="h1" gutterBottom>Blood pressure report</Typography>
      <Typography color="text.secondary" gutterBottom>
        {readings.length} readings · generated {new Date().toLocaleDateString()}
      </Typography>

      {readings.length === 0 ? (
        <Typography>No readings to report.</Typography>
      ) : (
        <Stack spacing={3} sx={{ mt: 2 }}>
          <SummaryStats summary={summary} />
          <TrendChart readings={readings} />
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Date</TableCell><TableCell>Period</TableCell>
                <TableCell>Sys</TableCell><TableCell>Dia</TableCell><TableCell>Pulse</TableCell>
                <TableCell>Category</TableCell><TableCell>Symptoms</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {ordered.map((r) => (
                <TableRow key={r.id}>
                  <TableCell>{new Date(r.takenAt).toLocaleString()}</TableCell>
                  <TableCell>{r.period}</TableCell>
                  <TableCell>{r.systolic}</TableCell>
                  <TableCell>{r.diastolic}</TableCell>
                  <TableCell>{r.pulse}</TableCell>
                  <TableCell>{classify(r.systolic, r.diastolic).label}</TableCell>
                  <TableCell>{[...r.tags, r.note].filter(Boolean).join(', ')}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Stack>
      )}
    </Box>
  )
}
