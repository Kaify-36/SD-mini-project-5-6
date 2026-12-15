import { useEffect, useState } from 'react'
import { getErrorMessage } from '@/lib/errors'
import { subscribeToNotes } from '@/services/notesService'

export function useNotes(userId) {
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const unsubscribe = subscribeToNotes(
      userId,
      (nextNotes) => {
        setNotes(nextNotes)
        setError('')
        setLoading(false)
      },
      (listenError) => {
        setError(getErrorMessage(listenError))
        setLoading(false)
      },
    )
    // Stop listening when the page closes or the user changes.
    return unsubscribe
  }, [userId])

  return { notes, loading, error }
}
