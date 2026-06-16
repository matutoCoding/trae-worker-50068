import {
  Droplets, ArrowRightLeft, Waves, Wind, ThermometerSun,
  TrendingUp, Clock, ArrowDownCircle, ArrowUpCircle, ArrowRightCircle, ArrowLeftCircle, Plus, Zap
} from 'lucide-react'
import { useAppStore } from '@/store'
import StatCard from '@/components/Cards/StatCard'
import PageCard from '@/components/Cards/PageCard'
import StatusBadge from '@/components/Cards/StatusBadge'
import { formatNumber, getOperationColor, getStatusText, cn } from '@/utils'

const concSteps = [
  { label: '初级池', range: '3~8°Bé', min: 3, max: 8, color: 'from-cyan-300 to-sky-400', textColor: 'text-cyan-900' },
  { label: '中级池', range: '8~18°Bé', min: 8, max: 18, color: 'from-sky-400 to-blue-500', textColor: 'text-sky-50' },
  { label: '调节池', range: '18~28°Bé', min: 18, max: 28, color: 'from-blue-500 to-indigo-600', textColor: 'text-blue-50' },
  { label: '结晶池', range: '28~35°Bé', min: 28, max: 35, color: 'from-violet-600 to-amber-500', textColor: 'text-amber-50' },
]

const poolTypeLabel: Record<string, string> = {
  primary: '初级蒸发池', secondary: '中级浓缩池', adjustment: '高级调节池', crystallization: '结晶池',
}

export default function BrineDispatch() {
  const { brinePools, brineDispatches } = useAppStore()

  const intakeToday = brineDispatches.filter(d => d.operation === 'intake').reduce((s, d) => s + d.volume, 0)
  const dischargeToday = brineDispatches.filter(d => d.operation === 'discharge').reduce((s, d) => s + d.volume, 0)
  const transferVolume = brineDispatches.filter(d => d.operation.startsWith('transfer')).reduce((s, d) => s + d.volume, 0)
  const avgConc = brinePools.length ? brinePools.reduce((s, p) => s + p.concentration, 0) / brinePools.length : 0

  const opIconMap: Record<string, typeof ArrowDownCircle> = {
    intake: ArrowDownCircle, discharge: ArrowUpCircle,
    transfer_in: ArrowLeftCircle, transfer_out: ArrowRightCircle,
  }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-4 gap-4">
        <StatCard title="今日纳潮量" value={intakeTotalFormat(intakeToday)} unit="m³" icon={Waves} iconColor="text-cyan-600" trend={15} trendLabel="高于昨日" />
        <StatCard title="今日排淡量" value={dischargeToday} unit="m³" icon={Wind} iconColor="text-slate-600" trend={-8} trendLabel="低于昨日" />
        <StatCard title="卤水转输量" value={transferVolume} unit="m³" icon={ArrowRightLeft} iconColor="text-amber-600" trend={22} trendLabel="调度活跃" />
        <StatCard title="平均浓度" value={avgConc} unit="°Bé" decimals={1} icon={Droplets} iconColor="text-violet-600" trend={1.8} trendLabel="逐步升高" />
      </div>

      <PageCard
        title="卤水浓度梯度调度图"
        subtitle="四级卤水浓度梯级蒸发 · 箭头表示调度方向"
        action={
          <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-bold shadow-md hover:shadow-lg transition-all">
            <Zap className="w-3.5 h-3.5" /> 执行调度方案
          </button>
        }
      >
        <div className="space-y-6">
          <div className="grid grid-cols-4 gap-3">
            {concSteps.map((step, idx) => {
              const stepPools = brinePools.filter(p => p.concentration >= step.min && p.concentration < step.max + (idx === 3 ? 1 : 0))
              return (
                <div key={step.label} className="relative">
                  <div className={cn(
                    'rounded-2xl p-4 bg-gradient-to-br text-white shadow-lg overflow-hidden relative',
                    step.color
                  )}>
                    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_20%_0%,white,transparent_50%)]" />
                    <div className="relative">
                      <div className="flex items-center justify-between mb-1">
                        <div className="text-xs font-bold opacity-90">{step.label}</div>
                        <div className="w-7 h-7 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center">
                          <Droplets className="w-3.5 h-3.5" />
                        </div>
                      </div>
                      <div className="text-2xl font-bold tracking-tight">{step.range}</div>
                      <div className="text-[11px] opacity-80 mt-1">池区数量 {stepPools.length} 个</div>
                    </div>
                  </div>

                  <div className="mt-3 space-y-2 max-h-64 overflow-y-auto scrollbar-thin pr-1">
                    {stepPools.map(p => (
                      <div key={p.id} className="group p-2.5 rounded-xl border border-slate-200 bg-white hover:border-sky-300 hover:shadow-md transition-all">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1 min-w-0">
                            <div className="text-xs font-semibold text-slate-800 truncate">{p.name}</div>
                            <div className="text-[10.5px] text-slate-500 mt-0.5">{poolTypeLabel[p.type]}</div>
                          </div>
                          <StatusBadge status={p.status} />
                        </div>
                        <div className="mt-2 flex items-center gap-2">
                          <div className="flex-1">
                            <div className="flex justify-between text-[10.5px] text-slate-500 mb-1">
                              <span>浓度</span>
                              <span className="font-bold text-slate-700">{p.concentration}°Bé</span>
                            </div>
                            <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                              <div
                                className={cn('h-full rounded-full bg-gradient-to-r', step.color)}
                                style={{ width: `${Math.min(100, ((p.concentration - step.min) / (step.max - step.min)) * 100)}%` }}
                              />
                            </div>
                          </div>
                        </div>
                        <div className="mt-2 grid grid-cols-2 gap-1.5 text-[10.5px]">
                          <div className="p-1.5 rounded bg-slate-50 text-slate-600">
                            水深 <span className="font-semibold text-slate-800">{(p.depth * 100).toFixed(0)}cm</span>
                          </div>
                          <div className="p-1.5 rounded bg-slate-50 text-slate-600">
                            蓄水 <span className="font-semibold text-slate-800">{formatNumber(Math.round(p.currentVolume / p.capacity * 100))}%</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {idx < concSteps.length - 1 && (
                    <div className="hidden lg:flex absolute top-1/2 -right-3 -translate-y-1/2 z-10">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white shadow-lg shadow-amber-500/30">
                        <TrendingUp className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          <div className="rounded-xl p-4 bg-gradient-to-r from-cyan-50 via-sky-50 to-amber-50/60 border border-sky-100/60">
            <div className="text-xs font-semibold text-slate-700 mb-2">卤水蒸发浓缩路径示意</div>
            <div className="flex items-center gap-2 text-xs">
              {concSteps.map((s, i) => (
                <div key={s.label} className="flex items-center gap-2">
                  <span className={cn(
                    'px-3 py-1.5 rounded-lg font-semibold bg-gradient-to-r text-white shadow-sm',
                    s.color
                  )}>
                    {s.label}
                  </span>
                  {i < concSteps.length - 1 && (
                    <div className="flex items-center gap-0.5 text-amber-500">
                      <span className="w-6 h-0.5 bg-amber-400/50" />
                      <ArrowRightLeft className="w-3.5 h-3.5" />
                      <span className="w-6 h-0.5 bg-amber-400/50" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </PageCard>

      <div className="grid grid-cols-3 gap-5">
        <PageCard
          title="纳潮排淡操作记录"
          subtitle="近3日纳潮与排淡作业日志"
          className="col-span-2"
          action={
            <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500 text-white text-xs font-semibold hover:bg-sky-600 transition-colors">
              <Plus className="w-3.5 h-3.5" /> 登记操作
            </button>
          }
        >
          <div className="space-y-2 max-h-[420px] overflow-y-auto scrollbar-thin pr-1">
            {brineDispatches.map(d => {
              const Icon = opIconMap[d.operation]
              const pool = brinePools.find(p => p.id === d.pool_id)
              return (
                <div key={d.id} className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:border-sky-200 hover:bg-sky-50/30 transition-all">
                  <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0', getOperationColor(d.operation))}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-slate-800">{getStatusText(d.operation)}</span>
                      <span className="text-[10.5px] text-slate-400">→</span>
                      <span className="text-xs text-slate-700 font-medium">{pool?.name}</span>
                      {d.sourcePool && <span className="text-[10.5px] text-slate-400">来自 {brinePools.find(p => p.id === d.sourcePool)?.name}</span>}
                      {d.targetPool && <span className="text-[10.5px] text-slate-400">去往 {brinePools.find(p => p.id === d.targetPool)?.name}</span>}
                    </div>
                    <div className="flex items-center gap-3 mt-1 text-[11px] text-slate-500">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{d.date} {d.time}</span>
                      <span>操作员: {d.operator}</span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-lg font-bold text-slate-900 leading-none">{formatNumber(d.volume)}<span className="text-xs text-slate-400 font-normal ml-0.5">m³</span></div>
                    <div className="text-[11px] text-slate-500 mt-1">浓度 {d.concentration}°Bé</div>
                  </div>
                </div>
              )
            })}
          </div>
        </PageCard>

        <PageCard
          title="今日调度统计"
          subtitle="各类型操作水量汇总"
        >
          <div className="space-y-4">
            {[
              { label: '纳潮进水', v: intakeToday, c: 'from-cyan-400 to-sky-500', i: ArrowDownCircle },
              { label: '卤水转输', v: transferVolume, c: 'from-sky-500 to-indigo-500', i: ArrowRightLeft },
              { label: '排淡排水', v: dischargeToday, c: 'from-slate-400 to-slate-500', i: ArrowUpCircle },
            ].map(s => {
              const total = intakeToday + transferVolume + dischargeToday
              const pct = total ? (s.v / total * 100) : 0
              return (
                <div key={s.label}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center text-white bg-gradient-to-br', s.c)}>
                        <s.i className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-semibold text-slate-700">{s.label}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-slate-900">{formatNumber(s.v)} m³</div>
                      <div className="text-[10.5px] text-slate-400">{pct.toFixed(0)}%</div>
                    </div>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div className={cn('h-full rounded-full bg-gradient-to-r transition-all', s.c)} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              )
            })}
            <div className="pt-3 mt-3 border-t border-slate-100">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-700">累计总水量</span>
                <span className="text-xl font-bold text-slate-900">{formatNumber(intakeToday + transferVolume + dischargeToday)} <span className="text-xs text-slate-400 font-normal">m³</span></span>
              </div>
            </div>
            <div className="rounded-xl p-4 bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100/60">
              <div className="flex items-start gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white shrink-0 mt-0.5">
                  <ThermometerSun className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-amber-900">天气提示</div>
                  <div className="text-[11px] text-amber-800/80 mt-0.5 leading-relaxed">
                    今日晴转多云，气温28~33°C，风力东南风3级，适宜纳潮作业，建议加强结晶池浓度监测。
                  </div>
                </div>
              </div>
            </div>
          </div>
        </PageCard>
      </div>
    </div>
  )
}

function intakeTotalFormat(n: number) { return n }
