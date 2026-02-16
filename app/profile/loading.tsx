export default function Loading() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="h-64 bg-muted rounded"></div>
            <div className="h-32 bg-muted rounded mt-6"></div>
          </div>
          <div className="lg:col-span-3">
            <div className="h-12 bg-muted rounded mb-6"></div>
            <div className="space-y-4">
              <div className="h-32 bg-muted rounded"></div>
              <div className="h-32 bg-muted rounded"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
