import { useState } from 'react'
import {
  MapPin, Users, FileText, Layers, Maximize2, User,
  Phone, Calendar, DollarSign, MoreHorizontal, Plus, ChevronRight
} from 'lucide-react'
import { useAppStore } from '@/store'
import StatCard from '@/components/Cards/StatCard'
import PageCard from '@/components/Cards/PageCard'
import StatusBadge from '@/components/Cards/StatusBadge'
import { cn, formatDate, formatCurrency, formatNumber } from '@/utils'

const fieldBgMap: Record<string, string> = {
  active: 'from-sky-400 via-sky-500 to-blue-600',
  maintenance: 'from-amber-400 via-amber-500 to-orange-500',
  inactive: 'from-slate-300 via-slate-400 to-slate-500',
}

export default function SaltFields() {
  const { saltFields, contracts, brinePools } = useAppStore()
  const [activeField, setActiveField] = useState<string | null>(null)
  const [tab, setTab] = useState<'grid' | 'contract'>('grid')

  const totalArea = saltFields.reduce((s, f) => s + f.area, 0)
  const activeCount = saltFields.filter(f => f.status === 'active').length
  const contractActive = contracts.filter(c => c.status === 'active').length
  const totalFee = contracts.filter(c => c.status === 'active').reduce((s, c) => s + c.fee, 0)

  const poolsByField = (fid: string) => brinePools.filter(p => p.field_id === fid)
  const contractByField = (fid: string) => contracts.find(c => c.field_id === fid)

  const maxRow = Math.max(...saltFields.map(f => f.gridRow)) + 1
  const maxCol = Math.max(...saltFields.map(f => f.gridCol)) + 1

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-4 gap-4">
        <StatCard title="盐田总面积" value={totalArea / 10000} unit="公顷" decimals={2} icon={Layers} iconColor="text-sky-600" trend={3.2} trendLabel="较去年" />
        <StatCard title="运行中盐田" value={activeCount} suffix={`/${saltFields.length} 个`} icon={MapPin} iconColor="text-emerald-600" trend={12.5} trendLabel="环比增长" />
        <StatCard title="有效承包合同" value={contractActive} suffix={`/${contracts.length} 份`} icon={FileText} iconColor="text-amber-600" trend={-1} trendLabel="本月到期1份" />
        <StatCard title="年度承包总额" value={totalFee} unit="元" icon={DollarSign} iconColor="text-violet-600" trend={8.3} trendLabel="同比增长" />
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1 p-1 bg-white rounded-xl border border-slate-200 shadow-sm">
          {(['grid', 'contract'] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                'px-4 py-1.5 rounded-lg text-sm font-medium transition-all',
                tab === t
                  ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              )}
            >
              {t === 'grid' ? '盐田池区分布' : '承包合同管理'}
            </button>
          ))}
        </div>
        <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white text-sm font-medium shadow-md shadow-sky-500/25 hover:shadow-lg transition-all">
          <Plus className="w-4 h-4" /> 新增{tab === 'grid' ? '盐田登记' : '承包合同'}
        </button>
      </div>

      {tab === 'grid' ? (
        <div className="grid grid-cols-3 gap-5">
          <PageCard
            title="盐田池区分布地图"
            subtitle="点击区块查看详情 · 不同颜色表示运行状态"
            className="col-span-2"
          >
            <div className="space-y-4">
              <div
                className="grid gap-3 p-4 rounded-xl bg-gradient-to-br from-sky-50 via-cyan-50 to-amber-50/40 border border-sky-100/60"
                style={{ gridTemplateColumns: `repeat(${maxCol}, minmax(0, 1fr))` }}
              >
                {Array.from({ length: maxRow }).map((_, r) =>
                  Array.from({ length: maxCol }).map((__, c) => {
                    const field = saltFields.find(f => f.gridRow === r && f.gridCol === c)
                    if (!field) return <div key={`${r}-${c}`} className="aspect-[4/3] rounded-lg" />
                    const isActive = activeField === field.id
                    return (
                      <button
                        key={field.id}
                        onClick={() => setActiveField(isActive ? null : field.id)}
                        className={cn(
                          'group relative aspect-[4/3] rounded-xl p-3 text-left transition-all duration-300 overflow-hidden',
                          'bg-gradient-to-br', fieldBgMap[field.status],
                          isActive && 'ring-4 ring-amber-400/50 scale-[1.02] z-10',
                          !isActive && 'hover:scale-[1.02] hover:shadow-xl'
                        )}
                      >
                        <div className="absolute inset-0 opacity-20">
                          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,white,transparent_50%)]" />
                        </div>
                        <div className="relative text-white">
                          <div className="flex items-start justify-between">
                            <div className="font-bold text-sm leading-tight">{field.name}</div>
                            <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-md bg-white/20 hover:bg-white/30 backdrop-blur-sm">
                              <Maximize2 className="w-3 h-3" />
                            </button>
                          </div>
                          <div className="mt-2 text-[10px] opacity-90 space-y-0.5">
                            <div>{(field.area / 10000).toFixed(2)} 公顷</div>
                            <div className="opacity-80">{field.location}</div>
                          </div>
                          <div className="mt-3 pt-2 border-t border-white/20 flex items-center gap-1">
                            <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                            <span className="text-[10px] font-medium">
                              {field.status === 'active' ? '正常运营' : field.status === 'maintenance' ? '维护施工' : '暂停使用'}
                            </span>
                          </div>
                        </div>
                      </button>
                    )
                  })
                )}
              </div>

              <div className="flex items-center gap-5 text-xs text-slate-600 px-2">
                {[
                  { c: 'from-sky-400 to-blue-600', t: '运行中', n: activeCount },
                  { c: 'from-amber-400 to-orange-500', t: '维护中', n: saltFields.filter(f => f.status === 'maintenance').length },
                  { c: 'from-slate-300 to-slate-500', t: '停用', n: saltFields.filter(f => f.status === 'inactive').length },
                ].map(l => (
                  <div key={l.t} className="flex items-center gap-2">
                    <div className={`w-4 h-4 rounded-md bg-gradient-to-br ${l.c}`} />
                    <span className="font-medium">{l.t}</span>
                    <span className="text-slate-400">{l.n}个</span>
                  </div>
                ))}
              </div>
            </div>
          </PageCard>

          <PageCard
            title={activeField ? (saltFields.find(f => f.id === activeField)?.name ?? '盐田详情') : '盐田详情'}
            subtitle={activeField ? '池区组成与承包信息' : '请点击左侧地图查看详情'}
          >
            {activeField ? (() => {
              const f = saltFields.find(x => x.id === activeField)!
              const ct = contractByField(f.id)
              const pools = poolsByField(f.id)
              return (
                <div className="space-y-4">
                  <div className="rounded-xl p-4 bg-gradient-to-br from-sky-50 to-amber-50/40 border border-sky-100/60">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="text-lg font-bold text-slate-900">{f.name}</div>
                        <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                          <MapPin className="w-3 h-3" />{f.location}
                        </div>
                      </div>
                      <StatusBadge status={f.status} />
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="p-2.5 rounded-lg bg-white/70">
                        <div className="text-[11px] text-slate-500">占地面积</div>
                        <div className="font-semibold text-slate-900">{formatNumber(f.area)} m²</div>
                      </div>
                      <div className="p-2.5 rounded-lg bg-white/70">
                        <div className="text-[11px] text-slate-500">池区数量</div>
                        <div className="font-semibold text-slate-900">{pools.length} 个</div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-semibold text-slate-700 mb-2 flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-sky-600" />
                      承包信息
                    </div>
                    {ct ? (
                      <div className="rounded-xl p-3.5 border border-slate-200/80 bg-white">
                        <div className="flex items-center gap-2.5 mb-3">
                          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white font-bold text-sm">
                            {ct.contractor[0]}
                          </div>
                          <div className="flex-1">
                            <div className="font-semibold text-sm text-slate-900">{ct.contractor}</div>
                            <div className="text-xs text-slate-500 flex items-center gap-1">
                              <Phone className="w-3 h-3" />{ct.contractorPhone}
                            </div>
                          </div>
                          <StatusBadge status={ct.status} />
                        </div>
                        <div className="space-y-2 text-xs border-t border-slate-100 pt-3">
                          <div className="flex justify-between">
                            <span className="text-slate-500 flex items-center gap-1"><Calendar className="w-3 h-3" />合同期限</span>
                            <span className="text-slate-700 font-medium">{formatDate(ct.startDate)} 至 {formatDate(ct.endDate)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500 flex items-center gap-1"><DollarSign className="w-3 h-3" />承包费用</span>
                            <span className="text-amber-600 font-bold">{formatCurrency(ct.fee)}</span>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="rounded-xl p-6 border border-dashed border-slate-300 text-center text-sm text-slate-400">
                        暂无承包信息
                      </div>
                    )}
                  </div>

                  <div>
                    <div className="text-xs font-semibold text-slate-700 mb-2 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-sky-600" />
                      下辖池区 ({pools.length})
                    </div>
                    <div className="space-y-2 max-h-56 overflow-y-auto scrollbar-thin pr-1">
                      {pools.map(p => (
                        <div key={p.id} className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50/80 hover:bg-slate-50 transition-colors">
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium text-slate-800 truncate">{p.name}</div>
                            <div className="text-[11px] text-slate-500">
                              浓度 {p.concentration}°Bé · 水深 {(p.depth * 100).toFixed(0)}cm
                            </div>
                          </div>
                          <StatusBadge status={p.status} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })() : (
              <div className="h-80 flex flex-col items-center justify-center text-slate-400">
                <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mb-3">
                  <MapPin className="w-8 h-8 text-slate-300" />
                </div>
                <div className="text-sm">点击左侧盐田区块</div>
                <div className="text-xs text-slate-300 mt-1">查看详细信息</div>
              </div>
            )}
          </PageCard>
        </div>
      ) : (
        <PageCard
          title="承包合同台账"
          subtitle="全部承包合同信息及执行状态"
          action={<span className="text-xs text-slate-500">共 {contracts.length} 份合同</span>}
        >
          <div className="overflow-x-auto scrollbar-thin -mx-5">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50/60 text-slate-600">
                  <th className="text-left px-5 py-3 font-semibold text-xs uppercase tracking-wider">合同编号</th>
                  <th className="text-left px-5 py-3 font-semibold text-xs uppercase tracking-wider">对应盐田</th>
                  <th className="text-left px-5 py-3 font-semibold text-xs uppercase tracking-wider">承包方</th>
                  <th className="text-left px-5 py-3 font-semibold text-xs uppercase tracking-wider">合同期限</th>
                  <th className="text-right px-5 py-3 font-semibold text-xs uppercase tracking-wider">承包费用</th>
                  <th className="text-center px-5 py-3 font-semibold text-xs uppercase tracking-wider">状态</th>
                  <th className="text-right px-5 py-3 font-semibold text-xs uppercase tracking-wider">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {contracts.map((c, i) => {
                  const f = saltFields.find(x => x.id === c.field_id)
                  return (
                    <tr key={c.id} className="hover:bg-sky-50/30 transition-colors">
                      <td className="px-5 py-3.5 font-mono text-xs text-slate-500">{c.id.toUpperCase()}-{String(i + 1).padStart(4, '0')}</td>
                      <td className="px-5 py-3.5 font-medium text-slate-800">{f?.name ?? '-'}</td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center text-white font-bold text-xs">
                            {c.contractor[0]}
                          </div>
                          <div>
                            <div className="font-medium text-slate-800 leading-tight">{c.contractor}</div>
                            <div className="text-[11px] text-slate-500 leading-tight">{c.contractorPhone}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-slate-700">
                        <div className="text-xs leading-tight">{formatDate(c.startDate)}</div>
                        <div className="text-xs text-slate-400 leading-tight mt-0.5 flex items-center gap-1">
                          <ChevronRight className="w-3 h-3" /> {formatDate(c.endDate)}
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-right font-bold text-amber-600">{formatCurrency(c.fee)}</td>
                      <td className="px-5 py-3.5 text-center"><StatusBadge status={c.status} /></td>
                      <td className="px-5 py-3.5 text-right">
                        <button className="p-1.5 rounded-md hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors">
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </PageCard>
      )}
    </div>
  )
}
