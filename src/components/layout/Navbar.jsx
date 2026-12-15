import { BookOpen, LogOut, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import NavItem from '@/components/layout/NavItem'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/useAuth'
import { getErrorMessage } from '@/lib/errors'
import { logoutStudent } from '@/services/authService'

const PRIVATE_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/notes', label: 'My Notes' },
]

const PUBLIC_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/login', label: 'Sign in' },
  { to: '/register', label: 'Register' },
]

export default function Navbar() {
  const { user } = useAuth()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [error, setError] = useState('')
  const links = user ? PRIVATE_LINKS : PUBLIC_LINKS

  // Close the mobile menu whenever the page changes.
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  async function handleSignOut() {
    setError('')
    try {
      // ProtectedRoute then redirects away from private pages.
      await logoutStudent()
    } catch (signOutError) {
      setError(getErrorMessage(signOutError))
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b bg-card">
      <nav aria-label="Main" className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-4 px-4 py-3">
        <Link to="/" className="flex items-center gap-2 font-semibold">
          <BookOpen className="size-5 text-primary" aria-hidden="true" />
          Campus Workspace
        </Link>

        <Button
          variant="ghost"
          size="icon"
          className="ml-auto md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="main-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X /> : <Menu />}
        </Button>

        <div
          id="main-menu"
          className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-2 pt-3 md:ml-auto md:flex md:w-auto md:flex-row md:items-center md:pt-0`}
        >
          {links.map((link) => (
            <NavItem key={link.to} to={link.to}>
              {link.label}
            </NavItem>
          ))}
          {user && (
            <div className="flex flex-col gap-2 border-t pt-2 md:flex-row md:items-center md:border-t-0 md:border-l md:pt-0 md:pl-3">
              <span className="break-all text-sm text-muted-foreground" title="Signed in as">
                {user.email}
              </span>
              <Button variant="outline" size="sm" onClick={handleSignOut}>
                <LogOut /> Sign out
              </Button>
            </div>
          )}
        </div>
        {error && <p role="alert" className="w-full pt-2 text-sm text-destructive">{error}</p>}
      </nav>
    </header>
  )
}
