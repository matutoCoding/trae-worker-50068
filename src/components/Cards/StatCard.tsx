import { type LucideIcon, TrendingUp, TrendingDown } from 'lucide-react'
import { cn, formatNumber } from '@/utils'

interface StatCardProps {
  title: string
  value: number | string
  unit?: string
  decimals?: number
  icon: LucideIcon
  iconColor?: string
  trend?: number
  trendLabel?: string
  suffix?: string
  className?: string
}

export default function StatCard({
  title, value, unit, decimals = 0, icon: Icon,
  iconColor = 'text-sky-600', trend, trendLabel, suffix, className,
}: StatCardProps) {
  const displayValue = typeof value === 'number' ? formatNumber(value, decimals) : value
  const trendUp = (trend ?? 0) >= 0

  return (
    <div className={cn(
      'relative bg-white rounded-2xl p-5 crystal-glow gradient-border overflow-hidden transition-transform hover:-translate-y-0.5 duration-300',
      className,
    )}>
      <div className="absolute -right-6 -top-6 w-24 h-24 rounded-full bg-gradient-to-br from-sky-50 to-amber-50/60 opacity-60 blur-2xl" />
      <div className="relative">
        <div className="flex items-start justify-between mb-3">
          <span className="text-xs font-medium text-slate-500">{title}</span>
          <div className={cn(
            'w-10 h-10 rounded-xl flex items-center justify-center',
            'bg-gradient-to-br shadow-sm',
            iconColor.includes('amber') && 'from-amber-50 to-amber-100 ' + iconColor,
            iconColor.includes('emerald') && 'from-emerald-50 to-emerald-100 ' + iconColor,
            iconColor.includes('rose') && 'from-rose-50 to-rose-100 ' + iconColor,
            iconColor.includes('violet') && 'from-violet-50 to-violet-100 ' + iconColor,
            iconColor.includes('sky') && 'from-sky-50 to-sky-100 ' + iconColor,
            iconColor.includes('teal') && 'from-teal-50 to-teal-100 ' + iconColor,
          )}>
            <Icon className="w-5 h-5" strokeWidth={2} />
          </div>
        </div>
        <div className="flex items-end gap-1.5 animate-count">
          <span className="text-3xl font-bold text-slate-900 tracking-tight leading-none">
            {displayValue}
          </span>
          {unit && <span className="text-sm text-slate-500 font-medium mb-0.5">{unit}</span>}
          {suffix && !unit && <span className="text-sm text-slate-500 font-medium mb-0.5">{suffix}</span>}
        </div>
        {(trend !== undefined || trendLabel) && (
          <div className="mt-3 flex items-center gap-2 text-xs">
            {trend !== undefined && (
              <span className={cn(
                'inline-flex items-center gap-1 px-2 py-0.5 rounded-md font-semibold',
                trendUp ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
              )}>
                {trendUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {Math.abs(trend)}%
              </span>
            )}
            {trendLabel && <span className="text-slate-500">{trendLabel}</span>}
          </div>
        )}
      </div>
    </div>
  )
}
