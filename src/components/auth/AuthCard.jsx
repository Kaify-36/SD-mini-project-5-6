import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

// Shared frame for the login and registration forms.
export default function AuthCard({ title, description, children }) {
  return (
    <Card className="mx-auto w-full max-w-md">
      <CardHeader>
        <CardTitle className="text-2xl">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">{children}</CardContent>
    </Card>
  )
}
