import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import AuthCard from '@/components/auth/AuthCard'
import GoogleButton from '@/components/auth/GoogleButton'
import PasswordInput from '@/components/auth/PasswordInput'
import FeedbackMessage from '@/components/FeedbackMessage'
import FormField from '@/components/FormField'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { getErrorMessage } from '@/lib/errors'
import { validateEmail, validateLogin } from '@/lib/validation'
import { loginStudent, resendVerification, resetPassword } from '@/services/authService'

export default function Login() {
  const location = useLocation()
  const registeredEmail = location.state?.registeredEmail ?? ''
  const [values, setValues] = useState({ email: registeredEmail, password: '' })
  const [errors, setErrors] = useState({})
  const [feedback, setFeedback] = useState(
    registeredEmail
      ? { variant: 'success', text: `Verification email sent to ${registeredEmail}. Open the link (check spam too), then sign in.` }
      : null,
  )
  const [needsVerification, setNeedsVerification] = useState(false)
  const [busy, setBusy] = useState(false)
  useDocumentTitle('Sign in')

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  // Runs an auth action with a loading flag and a success or error message.
  async function run(action, successText) {
    setBusy(true)
    setFeedback(null)
    try {
      await action()
      if (successText) setFeedback({ variant: 'success', text: successText })
    } catch (error) {
      setNeedsVerification(error.code === 'app/email-not-verified')
      setFeedback({ variant: 'destructive', text: getErrorMessage(error) })
    } finally {
      setBusy(false)
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateLogin(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return
    setNeedsVerification(false)
    // On success GuestRoute redirects to the private workspace.
    run(() => loginStudent(values.email, values.password))
  }

  function handleForgotPassword() {
    const emailError = validateEmail(values.email)
    setErrors({ email: emailError || undefined })
    if (emailError) return
    run(() => resetPassword(values.email), 'If an account exists for this email, a password reset link has been sent.')
  }

  return (
    <AuthCard title="Sign in" description="Use your verified institutional email.">
      {feedback && <FeedbackMessage variant={feedback.variant}>{feedback.text}</FeedbackMessage>}
      {needsVerification && (
        <Button variant="outline" disabled={busy}
          onClick={() => run(() => resendVerification(values.email, values.password), 'A new verification email has been sent.')}>
          Resend verification email
        </Button>
      )}
      <form onSubmit={handleSubmit} noValidate className="grid gap-4">
        <FormField id="email" label="Institutional email" error={errors.email}>
          <Input id="email" name="email" type="email" autoComplete="email" placeholder="student@iiuc.ac.bd"
            value={values.email} onChange={handleChange} aria-invalid={Boolean(errors.email)} />
        </FormField>
        <FormField id="password" label="Password" error={errors.password}>
          <PasswordInput id="password" name="password" autoComplete="current-password"
            value={values.password} onChange={handleChange} aria-invalid={Boolean(errors.password)} />
        </FormField>
        <Button type="submit" disabled={busy}>
          {busy ? 'Please wait…' : 'Sign in'}
        </Button>
      </form>
      <Button variant="link" className="h-auto p-0" disabled={busy} onClick={handleForgotPassword}>
        Forgot password?
      </Button>
      <GoogleButton />
      <p className="text-center text-sm text-muted-foreground">
        New here?{' '}
        <Link to="/register" className="font-medium text-primary hover:underline">Create an account</Link>
      </p>
    </AuthCard>
  )
}
