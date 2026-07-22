import { Inbox } from 'lucide-react'
import { Link } from 'react-router-dom'
import Typography from './Typography'
import Button from './Button'

interface EmptyStateProps {
  icon?: React.ReactNode
  title: string
  description: string
  action?: {
    label: string
    href?: string
    onClick?: () => void
  }
}

export default function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-surface-800 mb-6">
        {icon || <Inbox className="w-8 h-8 text-surface-400" />}
      </div>
      <Typography variant="h3" className="mb-2">{title}</Typography>
      <Typography variant="muted" className="max-w-md mb-6">{description}</Typography>
      {action && action.href && (
        <Link to={action.href}>
          <Button>{action.label}</Button>
        </Link>
      )}
      {action && action.onClick && !action.href && (
        <Button onClick={action.onClick}>{action.label}</Button>
      )}
    </div>
  )
}
