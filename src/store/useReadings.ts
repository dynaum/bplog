import { useContext } from 'react'
import { ReadingsContext, type ReadingsContextValue } from './ReadingsContext'

export function useReadings(): ReadingsContextValue {
  const ctx = useContext(ReadingsContext)
  if (!ctx) throw new Error('useReadings must be used within ReadingsProvider')
  return ctx
}
