// Shown instead of a blank screen when the .env values are missing.
export default function SetupRequired() {
  return (
    <main className="mx-auto max-w-lg px-4 py-16">
      <h1 className="text-2xl font-bold">Firebase is not configured</h1>
      <p className="mt-3 text-muted-foreground">
        Copy <code>.env.example</code> to <code>.env</code>, add your Firebase web configuration, then restart the
        development server or rebuild the app.
      </p>
    </main>
  )
}
