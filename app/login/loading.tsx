export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-accent/5 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="animate-pulse space-y-6">
          <div className="text-center space-y-4">
            <div className="w-12 h-12 bg-muted rounded-lg mx-auto"></div>
            <div className="h-6 bg-muted rounded w-32 mx-auto"></div>
          </div>
          <div className="h-96 bg-muted rounded"></div>
        </div>
      </div>
    </div>
  )
}
