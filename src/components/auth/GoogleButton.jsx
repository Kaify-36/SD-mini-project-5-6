import { useState } from 'react'
import FeedbackMessage from '@/components/FeedbackMessage'
import { Button } from '@/components/ui/button'
import { getErrorMessage } from '@/lib/errors'
import { loginWithGoogle } from '@/services/authService'

// Used on both Login and Register. GuestRoute redirects after a successful sign-in.
export default function GoogleButton() {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function handleClick() {
    setBusy(true)
    setError('')
    try {
      await loginWithGoogle()
    } catch (googleError) {
      setError(getErrorMessage(googleError))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="grid gap-3">
      <p className="text-center text-sm text-muted-foreground">or</p>
      {error && <FeedbackMessage variant="destructive">{error}</FeedbackMessage>}
      <Button type="button" variant="outline" disabled={busy} onClick={handleClick}>
        {busy ? 'Opening Google…' : 'Continue with Google'}
      </Button>
      <p className="text-center text-xs text-muted-foreground">Only ac.bd Google accounts are accepted.</p>
    </div>
  )
}
