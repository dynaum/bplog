import { useMemo, useState } from 'react'
import { Stack, Typography } from '@mui/material'
import { useReadings } from '../store/useReadings'
import { filterByDays, summarize } from '../lib/stats'
import { RangePicker } from '../components/RangePicker'
import { SummaryStats } from '../components/SummaryStats'
import { TrendChart } from '../components/TrendChart'

export function TrendsScreen() {
  const { readings } = useReadings()
  const [days, setDays] = useState<number | null>(30)
  const filtered = useMemo(() => filterByDays(readings, days, new Date()), [readings, days])
  const summary = useMemo(() => summarize(filtered), [filtered])

  return (
    <Stack spacing={2}>
      <Typography variant="h5" component="h1">Trends</Typography>
      <RangePicker value={days} onChange={setDays} />
      {filtered.length === 0 ? (
        <Typography color="text.secondary">No readings in this range.</Typography>
      ) : (
        <>
          <TrendChart readings={filtered} />
          <SummaryStats summary={summary} />
        </>
      )}
    </Stack>
  )
}
