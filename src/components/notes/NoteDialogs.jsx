import NoteForm from '@/components/notes/NoteForm'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { formatDate } from '@/lib/format'

export function ViewNoteDialog({ note, onClose }) {
  return (
    <Dialog open={Boolean(note)} onOpenChange={(open) => !open && onClose()}>
      {note && (
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{note.title}</DialogTitle>
            <DialogDescription>Created {formatDate(note.createdAt)}</DialogDescription>
          </DialogHeader>
          <p className="break-words whitespace-pre-wrap">{note.content}</p>
        </DialogContent>
      )}
    </Dialog>
  )
}

export function EditNoteDialog({ note, onSave, onClose }) {
  return (
    <Dialog open={Boolean(note)} onOpenChange={(open) => !open && onClose()}>
      {note && (
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit note</DialogTitle>
            <DialogDescription>Change the title or content, then save.</DialogDescription>
          </DialogHeader>
          <NoteForm key={note.id} initialValues={note} submitLabel="Save changes" onSubmit={onSave} onCancel={onClose} />
        </DialogContent>
      )}
    </Dialog>
  )
}

export function DeleteNoteDialog({ note, onConfirm, onClose }) {
  return (
    <Dialog open={Boolean(note)} onOpenChange={(open) => !open && onClose()}>
      {note && (
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete this note?</DialogTitle>
            <DialogDescription className="break-words">
              “{note.title}” will be permanently removed. This cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={() => onConfirm(note)}>
              Delete note
            </Button>
          </DialogFooter>
        </DialogContent>
      )}
    </Dialog>
  )
}
