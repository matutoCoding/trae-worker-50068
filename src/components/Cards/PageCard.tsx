import type { ReactNode } from 'react'
import { cn } from '@/utils'

interface PageCardProps {
  title?: string
  subtitle?: string
  action?: ReactNode
  children: ReactNode
  className?: string
  bodyClassName?: string
  noPadding?: boolean
}

export default function PageCard({
  title, subtitle, action, children, className, bodyClassName, noPadding,
}: PageCardProps) {
  return (
    <section className={cn(
      'bg-white rounded-2xl crystal-glow gradient-border overflow-hidden',
      className,
    )}>
      {(title || action) && (
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            {title && (
              <h3 className="text-base font-bold text-slate-900 tracking-tight leading-tight">
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
            )}
          </div>
          {action}
        </div>
      )}
      <div className={cn(!noPadding && 'p-5', bodyClassName)}>
        {children}
      </div>
    </section>
  )
}
