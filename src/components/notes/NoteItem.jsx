import { Eye, Pencil, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { formatDate } from '@/lib/format'

// Displays one note. The parent passes the data and the event handlers.
export default function NoteItem({ note, onView, onEdit, onDelete }) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="break-words">{note.title}</CardTitle>
        <CardDescription>{formatDate(note.createdAt)}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="line-clamp-3 text-sm break-words whitespace-pre-wrap">{note.content}</p>
      </CardContent>
      <CardFooter className="flex-wrap gap-1 px-3">
        <Button variant="secondary" size="sm" onClick={() => onView(note)} aria-label={`View ${note.title}`}>
          <Eye /> View
        </Button>
        <Button variant="outline" size="sm" onClick={() => onEdit(note)} aria-label={`Edit ${note.title}`}>
          <Pencil /> Edit
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="ml-auto text-destructive"
          onClick={() => onDelete(note)}
          aria-label={`Delete ${note.title}`}
        >
          <Trash2 /> Delete
        </Button>
      </CardFooter>
    </Card>
  )
}
