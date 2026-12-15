import { CircleAlert, CircleCheck, Info } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'

const ICONS = { default: Info, success: CircleCheck, destructive: CircleAlert }

export default function FeedbackMessage({ variant = 'default', children }) {
  const Icon = ICONS[variant]
  return (
    <Alert variant={variant}>
      <Icon aria-hidden="true" />
      <AlertDescription>{children}</AlertDescription>
    </Alert>
  )
}
