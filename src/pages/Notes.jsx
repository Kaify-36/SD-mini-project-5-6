import { Search } from 'lucide-react'
import { useState } from 'react'
import FeedbackMessage from '@/components/FeedbackMessage'
import LoadingScreen from '@/components/LoadingScreen'
import { DeleteNoteDialog, EditNoteDialog, ViewNoteDialog } from '@/components/notes/NoteDialogs'
import NoteForm from '@/components/notes/NoteForm'
import NoteItem from '@/components/notes/NoteItem'
import PageHeading from '@/components/PageHeading'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { useAuth } from '@/hooks/useAuth'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { useNotes } from '@/hooks/useNotes'
import { getErrorMessage } from '@/lib/errors'
import { createNote, deleteNote, updateNote } from '@/services/notesService'

export default function Notes() {
  const { user } = useAuth()
  const { notes, loading, error } = useNotes(user.uid)
  const [search, setSearch] = useState('')
  const [viewing, setViewing] = useState(null)
  const [editing, setEditing] = useState(null)
  const [deleting, setDeleting] = useState(null)
  const [feedback, setFeedback] = useState(null)
  useDocumentTitle('My Notes')

  const term = search.trim().toLowerCase()
  const visibleNotes = notes.filter(
    (note) => note.title.toLowerCase().includes(term) || note.content.toLowerCase().includes(term),
  )

  // Runs a Firestore write, shows the result, and reports success to the caller.
  async function save(action, successText) {
    setFeedback(null)
    try {
      await action()
      setFeedback({ variant: 'success', text: successText })
      return true
    } catch (writeError) {
      setFeedback({ variant: 'destructive', text: getErrorMessage(writeError) })
      return false
    }
  }

  function handleAdd(values) {
    return save(() => createNote(user.uid, values), 'Note added.')
  }

  async function handleUpdate(values) {
    const saved = await save(() => updateNote(editing.id, values), 'Note updated.')
    if (saved) setEditing(null)
    return saved
  }

  async function handleDelete(note) {
    setDeleting(null)
    await save(() => deleteNote(note.id), 'Note deleted.')
  }

  return (
    <div className="grid gap-6">
      <PageHeading title="My Notes" description="Add, view, edit and remove your personal notes." />

      {feedback && <FeedbackMessage variant={feedback.variant}>{feedback.text}</FeedbackMessage>}
      {error && <FeedbackMessage variant="destructive">{error}</FeedbackMessage>}

      <div className="grid items-start gap-6 lg:grid-cols-[22rem_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>New note</CardTitle>
          </CardHeader>
          <CardContent>
            <NoteForm submitLabel="Add note" onSubmit={handleAdd} />
          </CardContent>
        </Card>

        <section aria-label="Saved notes" className="grid min-w-0 gap-4">
          <div className="relative">
            <Search className="pointer-events-none absolute top-3 left-3 size-4 text-muted-foreground" aria-hidden="true" />
            <Input type="search" value={search} onChange={(event) => setSearch(event.target.value)}
              placeholder="Search your notes" aria-label="Search your notes" className="pl-9" />
          </div>

          {loading && <LoadingScreen label="Loading your notes…" />}
          {!loading && !error && visibleNotes.length === 0 && (
            <p className="rounded-xl border border-dashed p-8 text-center text-muted-foreground">
              {notes.length === 0 ? 'You have no notes yet. Add your first note.' : 'No notes match your search.'}
            </p>
          )}

          <ul className="grid gap-4 sm:grid-cols-2">
            {visibleNotes.map((note) => (
              <li key={note.id} className="min-w-0">
                <NoteItem note={note} onView={setViewing} onEdit={setEditing} onDelete={setDeleting} />
              </li>
            ))}
          </ul>
        </section>
      </div>

      <ViewNoteDialog note={viewing} onClose={() => setViewing(null)} />
      <EditNoteDialog note={editing} onSave={handleUpdate} onClose={() => setEditing(null)} />
      <DeleteNoteDialog note={deleting} onConfirm={handleDelete} onClose={() => setDeleting(null)} />
    </div>
  )
}
