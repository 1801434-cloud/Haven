import { useState, useCallback } from 'react'

/**
 * Custom hook that manages an array of toast notifications.
 * Returns { toasts, addToast, removeToast }
 */
export function useToasts() {
  const [toasts, setToasts] = useState([])

  const addToast = useCallback((msg, type = 'success') => {
    const id = Date.now()
    setToasts(t => [...t, { id, msg, type }])
  }, [])

  const removeToast = useCallback((id) => {
    setToasts(t => t.filter(x => x.id !== id))
  }, [])

  return { toasts, addToast, removeToast }
}
