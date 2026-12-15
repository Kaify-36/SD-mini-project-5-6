import {
  browserPopupRedirectResolver,
  createUserWithEmailAndPassword,
  getAdditionalUserInfo,
  GoogleAuthProvider,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from 'firebase/auth'
import { auth } from '@/firebase'
import { isInstitutionalEmail, normalizeEmail } from '@/lib/validation'

function appError(code) {
  return Object.assign(new Error(code), { code })
}

// Checked here as well as in the forms, so no screen can skip the domain rule.
function requireInstitutionalEmail(email) {
  if (!isInstitutionalEmail(email)) throw appError('app/invalid-email-domain')
  return normalizeEmail(email)
}

export async function registerStudent(email, password) {
  const address = requireInstitutionalEmail(email)
  const { user } = await createUserWithEmailAndPassword(auth, address, password)
  try {
    await sendEmailVerification(user)
  } finally {
    // The new account stays signed out until the email is verified.
    await signOut(auth)
  }
}

export async function loginStudent(email, password) {
  const address = requireInstitutionalEmail(email)
  const { user } = await signInWithEmailAndPassword(auth, address, password)
  if (!user.emailVerified) {
    await signOut(auth)
    throw appError('app/email-not-verified')
  }
  // Fetch a new token so Firestore rules see email_verified = true.
  await user.getIdToken(true)
}

// Google sign-in follows the same domain and verification rules as email sign-in.
export async function loginWithGoogle() {
  const provider = new GoogleAuthProvider()
  provider.setCustomParameters({ prompt: 'select_account' })
  const result = await signInWithPopup(auth, provider, browserPopupRedirectResolver)
  const { user } = result

  if (!isInstitutionalEmail(user.email ?? '') || !user.emailVerified) {
    // Remove an account that was only just created by this rejected attempt.
    try {
      if (getAdditionalUserInfo(result)?.isNewUser) await user.delete()
    } finally {
      await signOut(auth)
    }
    throw appError('app/google-not-allowed')
  }
}

export async function resendVerification(email, password) {
  const address = requireInstitutionalEmail(email)
  const { user } = await signInWithEmailAndPassword(auth, address, password)
  try {
    if (!user.emailVerified) await sendEmailVerification(user)
  } finally {
    await signOut(auth)
  }
}

export async function resetPassword(email) {
  const address = requireInstitutionalEmail(email)
  await sendPasswordResetEmail(auth, address)
}

export function logoutStudent() {
  return signOut(auth)
}
