import { useState } from 'react'
import { Box, Card, CardContent, Snackbar, Stack, Typography } from '@mui/material'
import { alpha } from '@mui/material/styles'
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded'
import RadioButtonUncheckedRoundedIcon from '@mui/icons-material/RadioButtonUncheckedRounded'
import { ReadingForm } from '../components/ReadingForm'
import { useReadings } from '../store/useReadings'
import { todayStatus } from '../lib/today'
import type { Reading } from '../lib/types'

function StatusDot({ done, label }: { done: boolean; label: string }) {
  return (
    <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center' }}>
      {done ? (
        <CheckCircleRoundedIcon sx={{ fontSize: 18, color: 'success.main' }} />
      ) : (
        <RadioButtonUncheckedRoundedIcon sx={{ fontSize: 18, color: 'text.disabled' }} />
      )}
      <Typography variant="body2" sx={{ fontWeight: 600, color: done ? 'text.primary' : 'text.secondary' }}>
        {label} {done ? 'logged' : 'pending'}
      </Typography>
    </Stack>
  )
}

export function LogScreen() {
  const { readings, add } = useReadings()
  const [saved, setSaved] = useState(false)
  const status = todayStatus(readings, new Date())
  const nextPeriod = status.morning && !status.evening ? 'evening' : 'morning'
  const bothDone = status.morning && status.evening

  const handleSubmit = async (r: Reading) => {
    await add(r)
    setSaved(true)
  }

  return (
    <Stack spacing={2.5}>
      <Box>
        <Typography variant="h4" component="h1" sx={{ mb: 0.5 }}>
          Log a reading
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Two readings a day keeps your record clear.
        </Typography>
      </Box>

      <Card
        role="status"
        sx={{
          px: 2,
          py: 1.5,
          borderColor: (t) => (bothDone ? alpha(t.palette.success.main, 0.4) : t.palette.divider),
          backgroundColor: (t) => (bothDone ? alpha(t.palette.success.main, 0.08) : t.palette.background.paper),
        }}
      >
        <Stack direction="row" spacing={3} sx={{ alignItems: 'center', flexWrap: 'wrap', rowGap: 1 }}>
          <Typography variant="overline" color="text.secondary">
            Today
          </Typography>
          <StatusDot done={status.morning} label="Morning" />
          <StatusDot done={status.evening} label="Evening" />
        </Stack>
      </Card>

      <Card>
        <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
          <ReadingForm
            key={readings.length}
            defaultPeriod={nextPeriod}
            onSubmit={handleSubmit}
            submitLabel="Save reading"
          />
        </CardContent>
      </Card>

      <Snackbar
        open={saved}
        autoHideDuration={2500}
        onClose={() => setSaved(false)}
        message="Reading saved"
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        sx={{ bottom: { xs: 96, sm: 96 } }}
      />
    </Stack>
  )
}
