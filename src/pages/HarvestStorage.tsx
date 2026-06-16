import { useState } from 'react'
import {
  Factory, Warehouse, Package, ClipboardList, Plus, Search,
  CheckCircle2, ArrowRight, Users, Wrench, Clock, Scissors,
  PackageCheck, Truck, BarChart3
} from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { useAppStore } from '@/store'
import StatCard from '@/components/Cards/StatCard'
import PageCard from '@/components/Cards/PageCard'
import StatusBadge from '@/components/Cards/StatusBadge'
import { cn, formatDate, formatNumber, formatCurrency } from '@/utils'

export default function HarvestStorage() {
  const { harvestRecords, inventories, brinePools, equipments, qualityTests } = useAppStore()
  const [tab, setTab] = useState<'harvest' | 'storage'>('harvest')

  const totalHarvest = harvestRecords.reduce((s, h) => s + h.quantity, 0)
  const totalInventory = inventories.reduce((s, i) => s + i.quantity, 0)
  const storedQty = inventories.filter(i => i.status === 'stored').reduce((s, i) => s + i.quantity, 0)
  const qualified = qualityTests.filter(q => q.result === 'pass').length

  const harvestPieData = [
    { name: '东场一区', value: harvestRecords.filter(h => brinePools.find(p => p.id === h.pool_id)?.field_id === 'f1').reduce((s, h) => s + h.quantity, 0), color: '#0ea5e9' },
    { name: '东场二区', value: harvestRecords.filter(h => brinePools.find(p => p.id === h.pool_id)?.field_id === 'f2').reduce((s, h) => s + h.quantity, 0), color: '#f59e0b' },
    { name: '西场一区', value: harvestRecords.filter(h => brinePools.find(p => p.id === h.pool_id)?.field_id === 'f4').reduce((s, h) => s + h.quantity, 0), color: '#10b981' },
  ].filter(d => d.value > 0)

  const [step, setStep] = useState(1)

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-4 gap-4">
        <StatCard title="累计收盐" value={totalHarvest} unit="吨" decimals={1} icon={Factory} iconColor="text-amber-600" trend={18} trendLabel="同比增产" />
        <StatCard title="库存总量" value={totalInventory} unit="吨" decimals={1} icon={Warehouse} iconColor="text-sky-600" trend={5.2} trendLabel="较上周" />
        <StatCard title="在库待售" value={storedQty} unit="吨" decimals={1} icon={Package} iconColor="text-violet-600" trendLabel="当前仓位" />
        <StatCard title="质检合格率" value={qualityTests.length ? Math.round(qualified / qualityTests.length * 100) : 0} suffix="%" icon={CheckCircle2} iconColor="text-emerald-600" trend={2.1} trendLabel="较上月" />
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1 p-1 bg-white rounded-xl border border-slate-200 shadow-sm">
          {([
            { k: 'harvest', l: '结晶收盐登记', i: Factory },
            { k: 'storage', l: '原盐入库台账', i: Warehouse },
          ] as const).map(t => (
            <button
              key={t.k}
              onClick={() => setTab(t.k)}
              className={cn(
                'flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-sm font-medium transition-all',
                tab === t.k
                  ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              )}
            >
              <t.i className="w-4 h-4" />
              {t.l}
            </button>
          ))}
        </div>
        <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-white text-sm font-semibold shadow-md shadow-amber-500/25 hover:shadow-lg transition-all">
          <Plus className="w-4 h-4" /> {tab === 'harvest' ? '登记收盐' : '新增入库'}
        </button>
      </div>

      {tab === 'harvest' ? (
        <div className="grid grid-cols-3 gap-5">
          <PageCard
            title="收盐作业流程"
            subtitle="4步完成收盐登记与质检入库"
            className="col-span-1"
          >
            <div className="space-y-3">
              {[
                { s: 1, t: '选择结晶池', d: '确认已完成结晶的池区', i: Scissors, c: 'from-cyan-400 to-sky-500' },
                { s: 2, t: '登记收盐信息', d: '时间、产量、班组、设备', i: ClipboardList, c: 'from-sky-500 to-blue-500' },
                { s: 3, t: '取样质量检测', d: '氯化钠含量及杂质分析', i: CheckCircle2, c: 'from-blue-500 to-violet-500' },
                { s: 4, t: '合格原盐入库', d: '生成批次分配库位', i: PackageCheck, c: 'from-violet-500 to-emerald-500' },
              ].map(s => {
                const done = step > s.s
                const current = step === s.s
                return (
                  <div key={s.s} className={cn(
                    'group relative flex gap-3 p-3 rounded-xl border transition-all',
                    current && 'bg-gradient-to-br from-sky-50 to-amber-50/50 border-sky-200 shadow-sm',
                    done && 'bg-emerald-50/50 border-emerald-200/50',
                    !done && !current && 'bg-white border-slate-100'
                  )}>
                    <button
                      onClick={() => setStep(s.s)}
                      className={cn(
                        'w-10 h-10 shrink-0 rounded-xl bg-gradient-to-br flex items-center justify-center text-white shadow-md transition-transform group-hover:scale-105',
                        s.c,
                        done && 'shadow-emerald-500/20',
                        current && 'shadow-sky-500/20'
                      )}
                    >
                      {done ? <CheckCircle2 className="w-5 h-5" /> : <s.i className="w-5 h-5" />}
                    </button>
                    <div className="flex-1 min-w-0 pt-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-900">步骤{s.s}</span>
                        {current && <span className="text-[10px] px-1.5 py-0.5 rounded bg-sky-500 text-white">进行中</span>}
                        {done && <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500 text-white">已完成</span>}
                      </div>
                      <div className="text-sm font-semibold text-slate-800 mt-0.5">{s.t}</div>
                      <div className="text-[11px] text-slate-500 mt-0.5">{s.d}</div>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="mt-5 rounded-2xl p-4 bg-gradient-to-br from-slate-50 to-amber-50/50 border border-slate-200/60">
              <div className="text-xs font-bold text-slate-700 mb-3 flex items-center gap-1.5">
                <BarChart3 className="w-3.5 h-3.5 text-amber-600" />
                本年产区产量分布
              </div>
              <div className="h-40">
                <ResponsiveContainer>
                  <PieChart>
                    <Pie
                      data={harvestPieData}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={40}
                      outerRadius={65}
                      paddingAngle={3}
                    >
                      {harvestPieData.map((e, i) => <Cell key={i} fill={e.color} stroke="white" strokeWidth={2} />)}
                    </Pie>
                    <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #e2e8f0', fontSize: 12 }} formatter={(v: number) => `${v.toFixed(1)}吨`} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex flex-wrap gap-x-3 gap-y-1.5 mt-1">
                {harvestPieData.map(d => (
                  <div key={d.name} className="flex items-center gap-1.5 text-[11px]">
                    <div className="w-2.5 h-2.5 rounded-sm" style={{ background: d.color }} />
                    <span className="text-slate-600">{d.name}</span>
                    <span className="font-bold text-slate-800">{d.value.toFixed(1)}t</span>
                  </div>
                ))}
              </div>
            </div>
          </PageCard>

          <PageCard
            title="结晶收盐记录"
            subtitle="历史收盐作业台账 · 可按池区筛选"
            className="col-span-2"
            action={
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text" placeholder="搜索池区、班组..."
                  className="w-48 h-8 pl-8 pr-3 rounded-lg bg-slate-100 text-xs placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-100"
                />
              </div>
            }
          >
            <div className="space-y-2.5 max-h-[560px] overflow-y-auto scrollbar-thin pr-1">
              {harvestRecords.map((h, idx) => {
                const pool = brinePools.find(p => p.id === h.pool_id)
                const test = qualityTests.find(q => q.harvest_id === h.id)
                const inv = inventories.find(i => i.harvest_id === h.id)
                return (
                  <div key={h.id} className="group rounded-2xl p-4 border border-slate-200/80 hover:border-sky-300 hover:shadow-md transition-all">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 shrink-0 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-100 border border-amber-100 flex flex-col items-center justify-center">
                        <div className="text-[10px] text-amber-600 font-semibold">收盐</div>
                        <div className="text-xl font-bold text-amber-700 leading-none mt-0.5">#{idx + 1}</div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <h4 className="text-sm font-bold text-slate-900">{pool?.name}</h4>
                          {test && <StatusBadge status={test.result} customText={test.result === 'pass' ? '质检合格' : test.result === 'fail' ? '质检不合格' : '待检测'} />}
                          {inv && <StatusBadge status={inv.status} customText={inv.status === 'stored' ? '已入库' : inv.status === 'selling' ? '售卖中' : '已售罄'} />}
                        </div>
                        <div className="grid grid-cols-4 gap-2 mt-2">
                          <div className="flex items-center gap-1.5 text-[11px]">
                            <Clock className="w-3 h-3 text-slate-400" />
                            <span className="text-slate-500">{formatDate(h.date)}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-[11px]">
                            <Clock className="w-3 h-3 text-slate-400" />
                            <span className="text-slate-500">{h.startTime}~{h.endTime}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-[11px]">
                            <Users className="w-3 h-3 text-sky-500" />
                            <span className="text-slate-700 font-medium">{h.team}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-[11px]">
                            <Wrench className="w-3 h-3 text-violet-500" />
                            <span className="text-slate-700 font-medium">{h.equipment}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="flex items-baseline gap-1 justify-end">
                          <span className="text-2xl font-bold text-slate-900 tracking-tight">{h.quantity}</span>
                          <span className="text-xs text-slate-400">吨</span>
                        </div>
                        {inv && (
                          <div className="text-[10.5px] text-slate-500 mt-1 flex items-center justify-end gap-1">
                            <span className="font-mono text-slate-700">{inv.batchNo}</span>
                            <ArrowRight className="w-3 h-3 text-slate-400" />
                            <span>{inv.location}</span>
                          </div>
                        )}
                        {test && (
                          <div className="text-[10.5px] mt-0.5 text-slate-500">
                            NaCl <span className="font-bold text-emerald-600">{test.naclContent}%</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </PageCard>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-5">
          <PageCard
            title="库存概览"
            subtitle="各库位状态实时统计"
            className="col-span-1"
          >
            <div className="space-y-3">
              {[
                { s: 'stored', l: '在库存储', v: inventories.filter(i => i.status === 'stored').reduce((a, b) => a + b.quantity, 0), c: 'text-sky-600', bg: 'from-sky-50 to-sky-100/50', bar: 'from-sky-400 to-blue-500' },
                { s: 'selling', l: '售卖中', v: inventories.filter(i => i.status === 'selling').reduce((a, b) => a + b.quantity, 0), c: 'text-amber-600', bg: 'from-amber-50 to-orange-50', bar: 'from-amber-400 to-orange-500' },
                { s: 'sold', l: '已售罄', v: inventories.filter(i => i.status === 'sold').reduce((a, b) => a + b.quantity, 0), c: 'text-slate-500', bg: 'from-slate-50 to-slate-100', bar: 'from-slate-400 to-slate-500' },
              ].map(s => {
                const pct = totalInventory ? (s.v / totalInventory * 100) : 0
                return (
                  <div key={s.s} className={cn('rounded-xl p-3.5 bg-gradient-to-br border', s.bg)}>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-700">{s.l}</span>
                      <span className={cn('text-xs font-bold', s.c)}>{pct.toFixed(0)}%</span>
                    </div>
                    <div className="text-xl font-bold text-slate-900 mt-1.5">{s.v.toFixed(1)}<span className="text-xs text-slate-400 font-normal ml-1">吨</span></div>
                    <div className="h-1.5 mt-2 rounded-full bg-white/60 overflow-hidden">
                      <div className={cn('h-full rounded-full bg-gradient-to-r', s.bar)} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                )
              })}

              <div className="rounded-xl p-4 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-xs font-semibold text-slate-300">估值总额</div>
                  <Truck className="w-4 h-4 text-amber-400" />
                </div>
                <div className="text-2xl font-bold tracking-tight">{formatCurrency(Math.round(totalInventory * 500))}</div>
                <div className="text-[11px] text-slate-400 mt-1">按500元/吨参考价估算</div>
              </div>
            </div>
          </PageCard>

          <PageCard
            title="原盐入库台账"
            subtitle="全部批次入库记录与库位信息"
            className="col-span-2"
          >
            <div className="overflow-x-auto scrollbar-thin -mx-5">
              <table className="w-full text-xs">
                <thead className="bg-slate-50/70 text-slate-600">
                  <tr>
                    <th className="text-left px-5 py-3 font-semibold text-[11px] uppercase tracking-wider">批次号</th>
                    <th className="text-left px-5 py-3 font-semibold text-[11px] uppercase tracking-wider">对应收盐</th>
                    <th className="text-left px-5 py-3 font-semibold text-[11px] uppercase tracking-wider">库位</th>
                    <th className="text-right px-5 py-3 font-semibold text-[11px] uppercase tracking-wider">数量</th>
                    <th className="text-left px-5 py-3 font-semibold text-[11px] uppercase tracking-wider">入库日期</th>
                    <th className="text-center px-5 py-3 font-semibold text-[11px] uppercase tracking-wider">状态</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {inventories.map(inv => {
                    const h = harvestRecords.find(x => x.id === inv.harvest_id)
                    const pool = brinePools.find(p => p.id === h?.pool_id)
                    return (
                      <tr key={inv.id} className="hover:bg-amber-50/30 transition-colors">
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center">
                              <Package className="w-4 h-4 text-amber-600" />
                            </div>
                            <div>
                              <div className="font-mono text-[11px] font-bold text-slate-800">{inv.batchNo}</div>
                              <div className="text-[10px] text-slate-400">ID:{inv.id}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="text-[11px] font-medium text-slate-700">{pool?.name}</div>
                          <div className="text-[10px] text-slate-400">{h ? formatDate(h.date) : '-'}</div>
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-slate-100 text-slate-700 text-[11px] font-medium">
                            <Warehouse className="w-3 h-3" />
                            {inv.location}
                          </div>
                        </td>
                        <td className="px-5 py-3.5 text-right font-bold text-slate-900 text-sm">{inv.quantity}<span className="text-[10px] text-slate-400 font-normal ml-0.5">吨</span></td>
                        <td className="px-5 py-3.5 text-[11px] text-slate-600">{formatDate(inv.inDate)}</td>
                        <td className="px-5 py-3.5 text-center"><StatusBadge status={inv.status} /></td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </PageCard>
        </div>
      )}
    </div>
  )
}
