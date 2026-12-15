import { MailCheck, NotebookPen, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth } from '@/hooks/useAuth'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

const FEATURES = [
  { icon: MailCheck, title: 'Institutional sign-in', text: 'Register with your ac.bd email and verify it before entering.' },
  { icon: NotebookPen, title: 'Personal notes', text: 'Add, view, edit, search and delete notes from any device.' },
  { icon: ShieldCheck, title: 'Private by design', text: 'Security rules let each student reach only their own notes.' },
]

export default function Home() {
  const { user } = useAuth()
  useDocumentTitle('Home')

  return (
    <div className="grid gap-12">
      <section className="py-6 text-center sm:py-12">
        <p className="text-sm font-semibold tracking-wide text-primary uppercase">For university students</p>
        <h1 className="mx-auto mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-5xl">
          Your Campus Workspace for notes that stay with you
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground sm:text-lg">
          Keep lecture points, lab tasks and deadlines in one private place, secured with your institutional email.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          {user ? (
            <Button asChild size="lg">
              <Link to="/dashboard">Open my workspace</Link>
            </Button>
          ) : (
            <>
              <Button asChild size="lg">
                <Link to="/register">Create an account</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/login">Sign in</Link>
              </Button>
            </>
          )}
        </div>
      </section>

      <section aria-label="Features" className="grid gap-4 sm:grid-cols-3">
        {FEATURES.map(({ icon: Icon, title, text }) => (
          <Card key={title}>
            <CardHeader>
              <Icon className="size-6 text-primary" aria-hidden="true" />
              <CardTitle>{title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>{text}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  )
}
