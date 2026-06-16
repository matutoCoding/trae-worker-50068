import { useMemo } from 'react'
import {
  Wrench, Gauge, AlertCircle, Plus, MapPin, User, Calendar,
  Hammer, HardDrive, CircleDot, Clock, AlertTriangle, Check,
  Settings2, Wrench as WrenchIcon, Activity, Truck, Zap
} from 'lucide-react'
import { useAppStore } from '@/store'
import StatCard from '@/components/Cards/StatCard'
import PageCard from '@/components/Cards/PageCard'
import StatusBadge from '@/components/Cards/StatusBadge'
import { cn, formatDate, formatCurrency, formatNumber, getStatusText } from '@/utils'

const typeMap: Record<string, { label: string; icon: typeof Truck; bg: string; text: string; border: string }> = {
  harvester: { label: '扒盐机', icon: Wrench, bg: 'from-amber-50 to-orange-100/60', text: 'text-amber-700', border: 'border-amber-200/60' },
  conveyor: { label: '传送带', icon: Settings2, bg: 'from-sky-50 to-blue-100/50', text: 'text-sky-700', border: 'border-sky-200/60' },
  pump: { label: '抽水泵', icon: Zap, bg: 'from-cyan-50 to-teal-100/50', text: 'text-teal-700', border: 'border-cyan-200/60' },
  truck: { label: '运盐卡车', icon: Truck, bg: 'from-violet-50 to-indigo-100/50', text: 'text-violet-700', border: 'border-violet-200/60' },
  other: { label: '其他', icon: HardDrive, bg: 'from-slate-50 to-zinc-100/60', text: 'text-slate-700', border: 'border-slate-200/60' },
}

const typeColor: Record<string, string> = {
  harvester: '#f59e0b', conveyor: '#0ea5e9', pump: '#14b8a6', truck: '#8b5cf6', other: '#64748b',
}

function daysUntil(dateStr: string): number {
  const now = new Date()
  const target = new Date(dateStr)
  return Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
}

export default function EquipmentMgmt() {
  const { equipments, maintenanceLogs } = useAppStore()

  const working = equipments.filter(e => e.status === 'working').length
  const idle = equipments.filter(e => e.status === 'idle').length
  const maintenance = equipments.filter(e => e.status === 'maintenance').length
  const broken = equipments.filter(e => e.status === 'broken').length

  const totalHours = equipments.reduce((s, e) => s + e.totalHours, 0)
  const totalMainCost = maintenanceLogs.reduce((s, m) => s + m.cost, 0)

  const dueSoon = useMemo(() =>
    equipments.filter(e => daysUntil(e.nextMaintenance) <= 7 && e.status !== 'maintenance')
  , [equipments])

  const typeStats = useMemo(() => {
    const map = new Map<string, number>()
    equipments.forEach(e => map.set(e.type, (map.get(e.type) || 0) + 1))
    return Array.from(map.entries()).map(([k, v]) => ({
      type: k, name: getStatusText(k), count: v, color: typeColor[k] || '#64748b',
    }))
  }, [equipments])

  const statusColor = (s: string) => {
    switch (s) {
      case 'working': return 'from-emerald-400 to-teal-500'
      case 'idle': return 'from-slate-400 to-slate-500'
      case 'maintenance': return 'from-amber-400 to-orange-500'
      case 'broken': return 'from-rose-500 to-red-600'
      default: return 'from-slate-400 to-slate-500'
    }
  }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-5 gap-4">
        <StatCard title="设备总台数" value={equipments.length} suffix="台" icon={HardDrive} iconColor="text-sky-600" trendLabel="在册设备" />
        <StatCard title="运行中设备" value={working} suffix={`/${equipments.length}`} icon={CircleDot} iconColor="text-emerald-600" trendLabel="开机率" trend={Math.round(working / equipments.length * 100)} />
        <StatCard title="维护/故障" value={maintenance + broken} suffix="台" icon={WrenchIcon} iconColor="text-amber-600" trendLabel="待关注" />
        <StatCard title="累计工作时长" value={totalHours} suffix="h" icon={Gauge} iconColor="text-violet-600" trend={8.5} trendLabel="同比增长" />
        <StatCard title="累计维修成本" value={totalMainCost} unit="元" icon={AlertCircle} iconColor="text-rose-600" trend={-12} trendLabel="同比下降" />
      </div>

      {dueSoon.length > 0 && (
        <div className="rounded-2xl p-4 border border-amber-200/60 bg-gradient-to-r from-amber-50 via-orange-50 to-amber-50/50 flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white shrink-0 mt-0.5">
            <AlertTriangle className="w-4.5 h-4.5 w-[18px] h-[18px]" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-bold text-amber-900">设备保养提醒</div>
            <div className="text-[11px] text-amber-800/80 mt-0.5">
              以下设备将在7天内达到保养周期：
              {dueSoon.map((e, i) => (
                <span key={e.id}>
                  {i > 0 && '、'}
                  <span className="font-semibold">{e.name}</span>
                  <span className="text-amber-700">（还有{daysUntil(e.nextMaintenance)}天）</span>
                </span>
              ))}
            </div>
          </div>
          <button className="shrink-0 px-3 py-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-semibold hover:shadow-md transition-all">
            立即排期
          </button>
        </div>
      )}

      <div className="grid grid-cols-3 gap-5">
        <PageCard
          title="设备类型分布"
          subtitle="各类型设备数量统计"
          className="col-span-1"
        >
          <div className="space-y-3.5">
            {typeStats.map(t => {
              const pct = equipments.length ? t.count / equipments.length * 100 : 0
              return (
                <div key={t.type}>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <div className={cn(
                        'w-7 h-7 rounded-lg bg-gradient-to-br flex items-center justify-center text-white shadow-sm',
                        typeMap[t.type]?.bg?.replace('from-', 'from-').split(' ')[0].replace('from-', 'from-').slice(0)
                      )} style={{ background: `linear-gradient(135deg, ${t.color}dd, ${t.color})` }}>
                        {(() => { const T = typeMap[t.type]?.icon || HardDrive; return <T className="w-3.5 h-3.5" /> })()}
                      </div>
                      <span className="text-xs font-semibold text-slate-700">{t.name}</span>
                    </div>
                    <span className="text-xs">
                      <span className="font-bold text-slate-900">{t.count}</span>
                      <span className="text-slate-400 ml-0.5">台({pct.toFixed(0)}%)</span>
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: t.color }} />
                  </div>
                </div>
              )
            })}

            <div className="pt-3 mt-3 border-t border-slate-100">
              <div className="text-xs font-semibold text-slate-700 mb-2.5 flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-sky-600" />
                状态概览
              </div>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { l: '作业中', v: working, c: 'from-emerald-400 to-teal-500' },
                  { l: '空闲', v: idle, c: 'from-slate-400 to-slate-500' },
                  { l: '保养中', v: maintenance, c: 'from-amber-400 to-orange-500' },
                  { l: '故障', v: broken, c: 'from-rose-500 to-red-600' },
                ].map(s => (
                  <div key={s.l} className={cn('rounded-xl p-2.5 bg-gradient-to-br border text-white relative overflow-hidden', s.c, 'border-white/20')}>
                    <div className="text-[10px] opacity-90">{s.l}</div>
                    <div className="text-xl font-bold tracking-tight mt-0.5">{s.v}<span className="text-[10px] font-normal opacity-80 ml-0.5">台</span></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </PageCard>

        <PageCard
          title="设备台账 · 机具管理"
          subtitle="全部设备状态与基本信息"
          className="col-span-2"
          action={
            <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-sky-500 to-blue-600 text-white text-xs font-semibold shadow-sm hover:shadow-md transition-all">
              <Plus className="w-3.5 h-3.5" /> 新增设备
            </button>
          }
        >
          <div className="grid grid-cols-2 gap-3.5">
            {equipments.map(e => {
              const t = typeMap[e.type] || typeMap.other
              const Icon = t.icon
              const dueDays = daysUntil(e.nextMaintenance)
              const urgent = dueDays <= 7 && e.status !== 'maintenance'
              return (
                <div key={e.id} className={cn(
                  'group relative rounded-2xl p-4 border transition-all',
                  'bg-gradient-to-br from-white to-slate-50/40 hover:shadow-lg hover:border-sky-200 border-slate-200/80'
                )}>
                  <div className="flex items-start gap-3">
                    <div className={cn(
                      'w-14 h-14 shrink-0 rounded-2xl bg-gradient-to-br border flex items-center justify-center relative',
                      t.bg, t.border
                    )}>
                      <Icon className={cn('w-7 h-7', t.text)} strokeWidth={1.8} />
                      {e.status === 'working' && (
                        <div className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 ring-2 ring-white flex items-center justify-center">
                          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-1.5">
                            <h4 className="text-sm font-bold text-slate-900 tracking-tight">{e.name}</h4>
                            <StatusBadge status={e.status} className="!text-[10px] !px-1.5 !py-0" />
                          </div>
                          <div className="text-[11px] text-slate-500 mt-0.5">
                            {e.model} · <span className="font-mono">{e.serialNo}</span>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5 mt-2.5 text-[11px]">
                        <div className="flex items-center gap-1 text-slate-500">
                          <MapPin className="w-3 h-3 text-slate-400" />
                          <span className="truncate text-slate-600">{e.location}</span>
                        </div>
                        <div className="flex items-center gap-1 text-slate-500">
                          <User className="w-3 h-3 text-slate-400" />
                          <span className="text-slate-600">{e.operator}</span>
                        </div>
                        <div className="flex items-center gap-1 text-slate-500">
                          <Gauge className="w-3 h-3 text-slate-400" />
                          <span className="text-slate-600 font-medium">{formatNumber(e.totalHours)}h</span>
                        </div>
                        <div className="flex items-center gap-1 text-slate-500">
                          <Calendar className="w-3 h-3 text-slate-400" />
                          <span className={cn('font-medium', urgent ? 'text-amber-600' : 'text-slate-600')}>
                            保养剩{dueDays > 0 ? dueDays : 0}天
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-slate-100/80 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] text-slate-400">购入: {formatDate(e.purchaseDate)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 rounded-md hover:bg-sky-100 text-slate-400 hover:text-sky-600 transition-colors">
                        <Check className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1.5 rounded-md hover:bg-amber-100 text-slate-400 hover:text-amber-600 transition-colors">
                        <Wrench className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1.5 rounded-md hover:bg-violet-100 text-slate-400 hover:text-violet-600 transition-colors">
                        <Hammer className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  {urgent && (
                    <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                  )}
                </div>
              )
            })}
          </div>
        </PageCard>
      </div>

      <PageCard
        title="维护保养记录台账"
        subtitle="历史维修保养记录及费用明细"
        action={<span className="text-xs text-slate-500">累计费用：<span className="text-rose-600 font-bold">{formatCurrency(totalMainCost)}</span></span>}
      >
        <div className="overflow-x-auto scrollbar-thin -mx-5">
          <table className="w-full text-xs">
            <thead className="bg-slate-50/70 text-slate-600">
              <tr>
                <th className="text-left px-5 py-3 font-semibold text-[11px] uppercase tracking-wider">设备</th>
                <th className="text-left px-5 py-3 font-semibold text-[11px] uppercase tracking-wider">保养类型</th>
                <th className="text-left px-5 py-3 font-semibold text-[11px] uppercase tracking-wider">日期</th>
                <th className="text-left px-5 py-3 font-semibold text-[11px] uppercase tracking-wider">描述</th>
                <th className="text-left px-5 py-3 font-semibold text-[11px] uppercase tracking-wider">更换备件</th>
                <th className="text-left px-5 py-3 font-semibold text-[11px] uppercase tracking-wider">技师</th>
                <th className="text-right px-5 py-3 font-semibold text-[11px] uppercase tracking-wider">工时</th>
                <th className="text-right px-5 py-3 font-semibold text-[11px] uppercase tracking-wider">费用</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {maintenanceLogs.map(m => {
                const eq = equipments.find(x => x.id === m.equipment_id)
                return (
                  <tr key={m.id} className="hover:bg-sky-50/30 transition-colors">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        {eq && (() => {
                          const t = typeMap[eq.type] || typeMap.other
                          const Icon = t.icon
                          return (
                            <div className={cn('w-8 h-8 rounded-lg bg-gradient-to-br flex items-center justify-center text-white', t.bg)}>
                              <Icon className="w-4 h-4" style={{ color: t.text.replace('text-', '').includes('amber') ? '#b45309' : undefined }} />
                            </div>
                          )
                        })()}
                        <div>
                          <div className="text-[11.5px] font-semibold text-slate-800">{eq?.name || '-'}</div>
                          <div className="text-[10px] text-slate-400">{eq?.model}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <span className={cn(
                        'inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10.5px] font-semibold border',
                        m.type === 'routine' && 'bg-sky-50 text-sky-700 border-sky-200',
                        m.type === 'repair' && 'bg-rose-50 text-rose-700 border-rose-200',
                        m.type === 'inspection' && 'bg-violet-50 text-violet-700 border-violet-200',
                        m.type === 'overhaul' && 'bg-amber-50 text-amber-700 border-amber-200',
                      )}>
                        {m.type === 'routine' && <Check className="w-3 h-3" />}
                        {m.type === 'repair' && <Wrench className="w-3 h-3" />}
                        {m.type === 'inspection' && <Gauge className="w-3 h-3" />}
                        {m.type === 'overhaul' && <Hammer className="w-3 h-3" />}
                        {getStatusText(m.type)}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-[11px] text-slate-600">{formatDate(m.date)}</td>
                    <td className="px-5 py-3 text-[11px] text-slate-700 max-w-xs truncate" title={m.description}>{m.description}</td>
                    <td className="px-5 py-3 text-[11px] text-slate-600">{m.parts || <span className="text-slate-400">-</span>}</td>
                    <td className="px-5 py-3 text-[11px] text-slate-700 font-medium">{m.technician}</td>
                    <td className="px-5 py-3 text-right text-[11px] font-semibold text-slate-700">{m.duration}h</td>
                    <td className="px-5 py-3 text-right">
                      {m.cost > 0
                        ? <span className="text-[12px] font-bold text-rose-600">{formatCurrency(m.cost)}</span>
                        : <span className="text-[11px] text-slate-400">免检</span>
                      }
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </PageCard>
    </div>
  )
}
