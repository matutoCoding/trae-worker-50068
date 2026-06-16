import { cn, getStatusColor, getStatusText } from '@/utils'

interface StatusBadgeProps {
  status: string
  className?: string
  showText?: boolean
  customText?: string
}

export default function StatusBadge({ status, className, showText = true, customText }: StatusBadgeProps) {
  return (
    <span className={cn(
      'inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium border',
      getStatusColor(status),
      className,
    )}>
      <span className={cn(
        'w-1.5 h-1.5 rounded-full',
        status === 'active' || status === 'working' || status === 'pass' || status === 'completed' || status === 'harvested' || status === 'stored'
          ? 'bg-current opacity-70'
          : status === 'inactive' || status === 'broken' || status === 'fail' || status === 'cancelled' || status === 'expired'
          ? 'bg-current opacity-70'
          : 'bg-current opacity-70 animate-pulse'
      )} />
      {showText && (customText || getStatusText(status))}
    </span>
  )
}
