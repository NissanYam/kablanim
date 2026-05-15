import { Loader2 } from 'lucide-react'

function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`animate-pulse rounded-xl bg-slate-200 ${className}`} aria-hidden />
}

export function LoadingScreen() {
  return (
    <div
      className="min-h-svh bg-slate-50"
      role="status"
      aria-live="polite"
      aria-label="טוען תוכן האתר"
    >
      <div className="border-b border-slate-200 bg-brand-900 px-4 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <Skeleton className="h-7 w-36 bg-brand-700" />
          <Skeleton className="h-10 w-28 rounded-full bg-brand-700" />
        </div>
      </div>

      <div className="bg-brand-900 px-4 py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-5">
            <Skeleton className="h-8 w-48 bg-brand-700" />
            <Skeleton className="h-14 w-full bg-brand-700" />
            <Skeleton className="h-14 w-4/5 bg-brand-700" />
            <Skeleton className="h-20 w-full bg-brand-700" />
            <div className="flex gap-8 pt-2">
              <Skeleton className="h-12 w-20 bg-brand-700" />
              <Skeleton className="h-12 w-20 bg-brand-700" />
              <Skeleton className="h-12 w-20 bg-brand-700" />
            </div>
          </div>
          <Skeleton className="h-[420px] w-full bg-brand-700" />
        </div>
      </div>

      <div className="flex flex-col items-center justify-center gap-4 py-16">
        <Loader2 className="size-10 animate-spin text-brand-600" aria-hidden />
        <p className="text-sm font-medium text-slate-600">טוען את תוכן האתר...</p>
      </div>

      <div className="mx-auto max-w-6xl space-y-6 px-4 pb-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-40" />
          ))}
        </div>
      </div>
    </div>
  )
}

export function ContentErrorScreen({
  message,
  onRetry,
}: {
  message: string
  onRetry: () => void
}) {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-4 bg-slate-50 px-4 text-center">
      <p className="text-lg font-semibold text-slate-900">לא ניתן לטעון את תוכן האתר</p>
      <p className="max-w-md text-sm text-slate-600">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
      >
        נסו שוב
      </button>
    </div>
  )
}
