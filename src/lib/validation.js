export const PASSWORD_MIN_LENGTH = 8
export const TITLE_MAX_LENGTH = 100
export const CONTENT_MAX_LENGTH = 5000

// Accepts name@ac.bd and any subdomain such as name@iiuc.ac.bd.
// Rejects look-alikes such as name@fakeac.bd or name@ac.bd.example.com.
const INSTITUTIONAL_EMAIL = /^[^\s@]+@([a-z0-9-]+\.)*ac\.bd$/i

export function normalizeEmail(email) {
  return email.trim().toLowerCase()
}

export function isInstitutionalEmail(email) {
  return typeof email === 'string' && INSTITUTIONAL_EMAIL.test(email.trim())
}

export function validateEmail(email) {
  if (!email.trim()) return 'Email is required.'
  if (!isInstitutionalEmail(email)) {
    return 'Use your institutional email ending in ac.bd (for example, student@iiuc.ac.bd).'
  }
  return ''
}

export function validateLogin({ email, password }) {
  const errors = {}
  const emailError = validateEmail(email)
  if (emailError) errors.email = emailError
  if (!password) errors.password = 'Password is required.'
  return errors
}

export function validateRegistration({ email, password, confirmPassword }) {
  const errors = {}
  const emailError = validateEmail(email)
  if (emailError) errors.email = emailError

  if (password.length < PASSWORD_MIN_LENGTH) {
    errors.password = `Password must be at least ${PASSWORD_MIN_LENGTH} characters.`
  } else if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    errors.password = 'Password must contain at least one letter and one number.'
  }

  if (!confirmPassword) errors.confirmPassword = 'Please confirm your password.'
  else if (password !== confirmPassword) errors.confirmPassword = 'Passwords do not match.'
  return errors
}

export function validateNote({ title, content }) {
  const errors = {}
  if (!title.trim()) errors.title = 'Title is required.'
  else if (title.trim().length > TITLE_MAX_LENGTH) {
    errors.title = `Title must be ${TITLE_MAX_LENGTH} characters or fewer.`
  }
  if (!content.trim()) errors.content = 'Content is required.'
  else if (content.trim().length > CONTENT_MAX_LENGTH) {
    errors.content = `Content must be ${CONTENT_MAX_LENGTH} characters or fewer.`
  }
  return errors
}
