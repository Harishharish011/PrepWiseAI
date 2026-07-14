import { AlertTriangle } from 'lucide-react'
import Typography from './Typography'
import Button from './Button'

interface ErrorStateProps {
  title?: string
  message: string
  onRetry?: () => void
}

export default function ErrorState({
  title = 'Something went wrong',
  message,
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-red-500/10 mb-6">
        <AlertTriangle className="w-8 h-8 text-red-400" />
      </div>
      <Typography variant="h3" className="mb-2">{title}</Typography>
      <Typography variant="muted" className="max-w-md mb-6">{message}</Typography>
      {onRetry && (
        <Button variant="secondary" onClick={onRetry}>Try Again</Button>
      )}
    </div>
  )
}
