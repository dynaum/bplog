import { Box } from '@mui/material'
import { LineChart } from '@mui/x-charts/LineChart'
import type { Reading } from '../lib/types'

const srOnly = {
  position: 'absolute', width: 1, height: 1, padding: 0, margin: -1,
  overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap', border: 0,
} as const

export function TrendChart({ readings }: { readings: Reading[] }) {
  const x = readings.map((r) => new Date(r.takenAt))
  return (
    <Box>
      <Box aria-hidden="true">
      <LineChart
        height={300}
        xAxis={[{ data: x, scaleType: 'time' }]}
        series={[
          { data: readings.map((r) => r.systolic), label: 'Systolic' },
          { data: readings.map((r) => r.diastolic), label: 'Diastolic' },
          { data: readings.map((r) => r.pulse), label: 'Pulse' },
        ]}
      />
      </Box>
      <Box component="table" sx={srOnly}>
        <caption>Blood pressure readings over time</caption>
        <thead>
          <tr><th>Date</th><th>Systolic</th><th>Diastolic</th><th>Pulse</th></tr>
        </thead>
        <tbody>
          {readings.map((r) => (
            <tr key={r.id}>
              <td>{new Date(r.takenAt).toLocaleString()}</td>
              <td>{r.systolic}</td><td>{r.diastolic}</td><td>{r.pulse}</td>
            </tr>
          ))}
        </tbody>
      </Box>
    </Box>
  )
}
