import { LoaderCircle } from 'lucide-react'
import { useSession } from '../session/sessionContext'
import LoadProblem from './LoadProblem'

export default function StartupScreen() {
  const { status, message, retry } = useSession()
  if (status === 'offline') {
    return (
      <div className="mx-auto w-full max-w-lg px-4 py-16">
        <LoadProblem title="Nearest Surveyor could not start" error={{ message }} onRetry={retry} />
      </div>
    )
  }
  return (
    <div role="status" className="grid min-h-[50vh] place-items-center">
      <LoaderCircle aria-hidden className="size-8 animate-spin text-muted" />
      <span className="sr-only">Loading</span>
    </div>
  )
}
