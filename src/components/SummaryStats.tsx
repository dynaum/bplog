import { Card, CardContent, Grid, Typography, Stack, Box } from '@mui/material'
import type { Summary } from '../lib/stats'
import type { Category } from '../lib/types'

const CATEGORY_LABELS: Record<Category, string> = {
  normal: 'Normal', elevated: 'Elevated', stage1: 'Stage 1', stage2: 'Stage 2', crisis: 'Hypertensive crisis',
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <Card variant="outlined">
      <CardContent>
        <Typography variant="overline" color="text.secondary">{label}</Typography>
        <Typography variant="h6" component="p">{value}</Typography>
      </CardContent>
    </Card>
  )
}

export function SummaryStats({ summary }: { summary: Summary }) {
  if (summary.count === 0) return null
  return (
    <Stack spacing={2}>
      <Grid container spacing={1}>
        <Grid size={{ xs: 6, sm: 3 }}><Stat label="Avg systolic" value={`${summary.avgSystolic}`} /></Grid>
        <Grid size={{ xs: 6, sm: 3 }}><Stat label="Avg diastolic" value={`${summary.avgDiastolic}`} /></Grid>
        <Grid size={{ xs: 6, sm: 3 }}><Stat label="Avg pulse" value={`${summary.avgPulse}`} /></Grid>
        <Grid size={{ xs: 6, sm: 3 }}><Stat label="Sys min/max" value={`${summary.minSystolic}/${summary.maxSystolic}`} /></Grid>
      </Grid>
      <div>
        <Typography variant="subtitle2" component="p" gutterBottom>Category breakdown</Typography>
        <Box sx={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: 2 }}>
          {(Object.keys(CATEGORY_LABELS) as Category[]).map((k) => (
            <Typography key={k} variant="body2">
              {CATEGORY_LABELS[k]}: <strong>{summary.categoryCounts[k]}</strong>
            </Typography>
          ))}
        </Box>
      </div>
    </Stack>
  )
}
