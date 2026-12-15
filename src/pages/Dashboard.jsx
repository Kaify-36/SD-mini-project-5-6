import { CalendarDays, Clock, NotebookText, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import FeedbackMessage from '@/components/FeedbackMessage'
import LoadingScreen from '@/components/LoadingScreen'
import PageHeading from '@/components/PageHeading'
import SummaryCard from '@/components/SummaryCard'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth } from '@/hooks/useAuth'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { useNotes } from '@/hooks/useNotes'
import { formatDate, isWithinLastWeek } from '@/lib/format'

export default function Dashboard() {
  const { user } = useAuth()
  const { notes, loading, error } = useNotes(user.uid)
  useDocumentTitle('Dashboard')

  const studentName = user.email.split('@')[0]
  const latest = notes[0]
  const thisWeek = notes.filter((note) => isWithinLastWeek(note.createdAt)).length

  return (
    <div className="grid gap-6">
      <PageHeading title={`Welcome, ${studentName}`} description="Here is an overview of your notes.">
        <Button asChild>
          <Link to="/notes"><Plus /> Add or manage notes</Link>
        </Button>
      </PageHeading>

      {error && <FeedbackMessage variant="destructive">{error}</FeedbackMessage>}

      {loading ? (
        <LoadingScreen label="Loading your notes…" />
      ) : (
        !error && (
          <>
            <section aria-label="Summary" className="grid gap-4 sm:grid-cols-3">
              <SummaryCard label="Total notes" value={notes.length} icon={NotebookText} />
              <SummaryCard label="Added in the last 7 days" value={thisWeek} icon={CalendarDays} />
              <SummaryCard label="Latest note" value={latest ? formatDate(latest.createdAt) : 'None yet'}
                description={latest?.title} icon={Clock} />
            </section>

            <Card>
              <CardHeader>
                <CardTitle>Recent notes</CardTitle>
                <CardDescription>Your three newest notes.</CardDescription>
              </CardHeader>
              <CardContent>
                {notes.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No notes yet. Create your first one from My Notes.</p>
                ) : (
                  <ul className="divide-y">
                    {notes.slice(0, 3).map((note) => (
                      <li key={note.id} className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between sm:gap-4">
                        <span className="min-w-0 font-medium break-words">{note.title}</span>
                        <span className="shrink-0 text-sm text-muted-foreground">{formatDate(note.createdAt)}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </CardContent>
            </Card>
          </>
        )
      )}
    </div>
  )
}
