import { useState, useCallback } from 'react'
import { dbQuery } from '../lib/db'

/**
 * Custom hook that owns the grave_records fetch lifecycle.
 * Returns { records, dbReady, loadRecords }
 */
export function useRecords() {
  const [records, setRecords] = useState([])
  const [dbReady, setDbReady] = useState(false)

  const loadRecords = useCallback(async () => {
    try {
      const data = await dbQuery('grave_records')
      setRecords(data)
      setDbReady(true)
    } catch {
      setDbReady(false)
    }
  }, [])

  return { records, dbReady, loadRecords }
}
