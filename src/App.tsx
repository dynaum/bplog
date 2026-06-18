import { RouterProvider, createHashRouter } from 'react-router-dom'
import { ThemeModeProvider } from './theme/ThemeModeProvider'
import { ReadingsProvider } from './store/ReadingsContext'
import { AppShell } from './components/AppShell'
import { LogScreen } from './screens/LogScreen'
import { HistoryScreen } from './screens/HistoryScreen'
import { TrendsScreen } from './screens/TrendsScreen'
import { MoreScreen } from './screens/MoreScreen'
import { ReportScreen } from './screens/ReportScreen'

const router = createHashRouter([
  {
    element: <AppShell />,
    children: [
      { path: '/', element: <LogScreen /> },
      { path: '/history', element: <HistoryScreen /> },
      { path: '/trends', element: <TrendsScreen /> },
      { path: '/more', element: <MoreScreen /> },
    ],
  },
  { path: '/report', element: <ReportScreen /> },
])

export default function App() {
  return (
    <ThemeModeProvider>
      <ReadingsProvider>
        <RouterProvider router={router} />
      </ReadingsProvider>
    </ThemeModeProvider>
  )
}
