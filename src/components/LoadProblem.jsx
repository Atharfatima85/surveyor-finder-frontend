import Button from './Button'
import Notice from './Notice'

export default function LoadProblem({ title, error, onRetry }) {
  return (
    <div role="alert" className="space-y-4">
      <Notice tone="danger" title={title}>{error.message}</Notice>
      <Button variant="secondary" onClick={onRetry}>Try again</Button>
    </div>
  )
}
