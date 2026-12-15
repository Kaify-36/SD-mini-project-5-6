import { onAuthStateChanged } from 'firebase/auth'
import { createContext, useEffect, useState } from 'react'
import { auth } from '@/firebase'
import { isInstitutionalEmail } from '@/lib/validation'

export const AuthContext = createContext(null)

// Only verified institutional accounts count as signed in.
function isAllowed(user) {
  return Boolean(user && user.emailVerified && isInstitutionalEmail(user.email))
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Fires on load (restoring a saved session), sign-in and sign-out.
    return onAuthStateChanged(auth, (currentUser) => {
      setUser(isAllowed(currentUser) ? currentUser : null)
      setLoading(false)
    })
  }, [])

  return <AuthContext.Provider value={{ user, loading }}>{children}</AuthContext.Provider>
}
