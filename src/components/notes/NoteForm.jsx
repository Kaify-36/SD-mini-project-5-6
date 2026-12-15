import { useState } from 'react'
import FormField from '@/components/FormField'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { CONTENT_MAX_LENGTH, TITLE_MAX_LENGTH, validateNote } from '@/lib/validation'

const EMPTY_NOTE = { title: '', content: '' }

// One controlled form used for both adding and editing.
// Props: initialValues, submitLabel, onSubmit(values), onCancel.
export default function NoteForm({ initialValues = EMPTY_NOTE, submitLabel, onSubmit, onCancel }) {
  const [values, setValues] = useState({ title: initialValues.title, content: initialValues.content })
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)
  const [failed, setFailed] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateNote(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSaving(true)
    setFailed(false)
    const saved = await onSubmit(values)
    setSaving(false)
    // Keep the text if saving failed, so nothing typed is lost.
    setFailed(!saved)
    if (saved) setValues(EMPTY_NOTE)
  }

  const idPrefix = submitLabel.toLowerCase().replace(/\s+/g, '-')

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4">
      <FormField id={`${idPrefix}-title`} label="Title" error={errors.title}>
        <Input
          id={`${idPrefix}-title`}
          name="title"
          value={values.title}
          onChange={handleChange}
          maxLength={TITLE_MAX_LENGTH}
          placeholder="e.g. DBMS lab tasks"
          aria-invalid={Boolean(errors.title)}
        />
      </FormField>
      <FormField
        id={`${idPrefix}-content`}
        label="Content"
        error={errors.content}
        hint={`${values.content.length} / ${CONTENT_MAX_LENGTH} characters`}
      >
        <Textarea
          id={`${idPrefix}-content`}
          name="content"
          value={values.content}
          onChange={handleChange}
          maxLength={CONTENT_MAX_LENGTH}
          placeholder="Write your note here…"
          aria-invalid={Boolean(errors.content)}
        />
      </FormField>
      {failed && (
        <p role="alert" className="text-sm text-destructive">
          The note could not be saved. Your text is still here, so you can try again.
        </p>
      )}
      <div className="flex flex-wrap justify-end gap-2">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit" disabled={saving}>
          {saving ? 'Saving…' : submitLabel}
        </Button>
      </div>
    </form>
  )
}
