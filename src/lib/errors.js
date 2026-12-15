// Turns Firebase error codes into messages a student can act on.
const MESSAGES = {
  'auth/email-already-in-use': 'An account with this email already exists. Try signing in instead.',
  'auth/invalid-credential': 'Incorrect email or password.',
  'auth/invalid-email': 'That email address is not valid.',
  'auth/weak-password': 'Please choose a stronger password.',
  'auth/password-does-not-meet-requirements': 'Please choose a stronger password.',
  'auth/too-many-requests': 'Too many attempts. Please wait a few minutes and try again.',
  'auth/network-request-failed': 'Network problem. Check your internet connection.',
  'auth/operation-not-allowed': 'This sign-in method is not enabled in Firebase.',
  'auth/user-disabled': 'This account has been disabled.',
  'auth/popup-closed-by-user': 'Google sign-in was cancelled.',
  'auth/cancelled-popup-request': 'Google sign-in was cancelled.',
  'auth/popup-blocked': 'Your browser blocked the Google window. Allow pop-ups and try again.',
  'auth/unauthorized-domain': 'This web address is not authorised for Google sign-in in Firebase.',
  'auth/account-exists-with-different-credential': 'This email is already registered. Sign in with your password.',
  'app/google-not-allowed': 'Only Google accounts with a verified ac.bd email are allowed.',
  'permission-denied': 'You do not have permission to do that. Try signing in again.',
  unavailable: 'The service is unreachable. Check your internet connection.',
  'app/invalid-email-domain': 'Only ac.bd institutional email addresses are allowed.',
  'app/email-not-verified': 'Verify your email before signing in. Check your inbox and spam folder.',
}

export function getErrorMessage(error) {
  return MESSAGES[error?.code] ?? 'Something went wrong. Please try again.'
}
