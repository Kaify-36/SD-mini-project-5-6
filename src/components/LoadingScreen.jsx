import { LoaderCircle } from 'lucide-react'

export default function LoadingScreen({ label = 'Loading…' }) {
  return (
    <div role="status" className="flex min-h-48 flex-col items-center justify-center gap-3 text-muted-foreground">
      <LoaderCircle className="size-7 animate-spin" aria-hidden="true" />
      <p className="text-sm">{label}</p>
    </div>
  )
}
