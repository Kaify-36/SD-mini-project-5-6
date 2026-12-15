import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthCard from '@/components/auth/AuthCard'
import GoogleButton from '@/components/auth/GoogleButton'
import PasswordInput from '@/components/auth/PasswordInput'
import FeedbackMessage from '@/components/FeedbackMessage'
import FormField from '@/components/FormField'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { getErrorMessage } from '@/lib/errors'
import { normalizeEmail, PASSWORD_MIN_LENGTH, validateRegistration } from '@/lib/validation'
import { registerStudent } from '@/services/authService'

export default function Register() {
  const [values, setValues] = useState({ email: '', password: '', confirmPassword: '' })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()
  useDocumentTitle('Register')

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setFormError('')
    const nextErrors = validateRegistration(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    try {
      await registerStudent(values.email, values.password)
      navigate('/login', { replace: true, state: { registeredEmail: normalizeEmail(values.email) } })
    } catch (error) {
      setFormError(getErrorMessage(error))
      setSubmitting(false)
    }
  }

  return (
    <AuthCard title="Create your account" description="Only ac.bd institutional email addresses can register.">
      {formError && <FeedbackMessage variant="destructive">{formError}</FeedbackMessage>}
      <form onSubmit={handleSubmit} noValidate className="grid gap-4">
        <FormField id="email" label="Institutional email" error={errors.email}>
          <Input id="email" name="email" type="email" autoComplete="email" placeholder="student@iiuc.ac.bd"
            value={values.email} onChange={handleChange} aria-invalid={Boolean(errors.email)} />
        </FormField>
        <FormField id="password" label="Password" error={errors.password}
          hint={`At least ${PASSWORD_MIN_LENGTH} characters, with a letter and a number.`}>
          <PasswordInput id="password" name="password" autoComplete="new-password"
            value={values.password} onChange={handleChange} aria-invalid={Boolean(errors.password)} />
        </FormField>
        <FormField id="confirmPassword" label="Confirm password" error={errors.confirmPassword}>
          <PasswordInput id="confirmPassword" name="confirmPassword" autoComplete="new-password"
            value={values.confirmPassword} onChange={handleChange} aria-invalid={Boolean(errors.confirmPassword)} />
        </FormField>
        <Button type="submit" disabled={submitting}>
          {submitting ? 'Creating account…' : 'Register'}
        </Button>
      </form>
      <GoogleButton />
      <p className="text-center text-sm text-muted-foreground">
        Already registered?{' '}
        <Link to="/login" className="font-medium text-primary hover:underline">Sign in</Link>
      </p>
    </AuthCard>
  )
}
