import { useMemo } from 'react'
import {
  FlaskConical, Beaker, AlertTriangle, CheckCircle2, XCircle, Clock,
  Plus, FileText, Eye, TrendingUp, Activity, Award, Target,
} from 'lucide-react'
import {
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer,
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, BarChart, Bar, Cell,
} from 'recharts'
import { useAppStore } from '@/store'
import StatCard from '@/components/Cards/StatCard'
import PageCard from '@/components/Cards/PageCard'
import StatusBadge from '@/components/Cards/StatusBadge'
import { cn, formatDate, formatNumber } from '@/utils'

const STANDARD = { nacl: 95, moisture: 2, insolubles: 0.5, caso4: 1.2, mgcl2: 0.8 }

export default function QualityTest() {
  const { qualityTests, harvestRecords, brinePools, inventories } = useAppStore()

  const passRate = qualityTests.length ? qualityTests.filter(q => q.result === 'pass').length / qualityTests.length * 100 : 0
  const avgNacl = qualityTests.length ? qualityTests.reduce((s, q) => s + q.naclContent, 0) / qualityTests.length : 0
  const maxNacl = Math.max(...qualityTests.map(q => q.naclContent), 0)
  const unqualified = qualityTests.filter(q => q.result === 'fail').length

  const trendData = useMemo(() => [...qualityTests].reverse().map(q => {
    const h = harvestRecords.find(h => h.id === q.harvest_id)
    const pool = brinePools.find(p => p.id === h?.pool_id)
    return {
      batch: inventories.find(i => i.harvest_id === q.harvest_id)?.batchNo?.slice(-6) || pool?.name?.slice(-4) || '-',
      氯化钠: q.naclContent,
      水分: q.moisture,
      标准线: STANDARD.nacl,
    }
  }), [qualityTests, harvestRecords, brinePools, inventories])

  const radarData = (q: typeof qualityTests[number]) => ([
    { subject: '氯化钠', value: q.naclContent, full: 100, standard: STANDARD.nacl },
    { subject: '水分(反)', value: 100 - q.moisture * 20, full: 100, standard: 100 - STANDARD.moisture * 20 },
    { subject: '水不溶物(反)', value: 100 - q.insolubles * 40, full: 100, standard: 100 - STANDARD.insolubles * 40 },
    { subject: '硫酸钙(反)', value: 100 - q.calciumSulfate * 20, full: 100, standard: 100 - STANDARD.caso4 * 20 },
    { subject: '氯化镁(反)', value: 100 - q.magnesiumChloride * 30, full: 100, standard: 100 - STANDARD.mgcl2 * 30 },
  ])

  const latestTest = qualityTests[qualityTests.length - 1]

  const naclDistribution = useMemo(() => {
    const buckets = [
      { name: '<94%', min: 0, max: 94, c: '#ef4444' },
      { name: '94~95%', min: 94, max: 95, c: '#f59e0b' },
      { name: '95~96%', min: 95, max: 96, c: '#0ea5e9' },
      { name: '96~97%', min: 96, max: 97, c: '#8b5cf6' },
      { name: '≥97%', min: 97, max: 101, c: '#10b981' },
    ]
    return buckets.map(b => ({
      ...b, count: qualityTests.filter(q => q.naclContent >= b.min && q.naclContent < b.max).length,
    }))
  }, [qualityTests])

  function gaugeColor(v: number) {
    if (v >= STANDARD.nacl + 1.5) return '#10b981'
    if (v >= STANDARD.nacl) return '#0ea5e9'
    if (v >= STANDARD.nacl - 0.5) return '#f59e0b'
    return '#ef4444'
  }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-4 gap-4">
        <StatCard title="平均氯化钠含量" value={avgNacl} suffix="%" decimals={1} icon={FlaskConical} iconColor="text-sky-600" trend={0.8} trendLabel="优于国标" />
        <StatCard title="批次合格率" value={passRate} suffix="%" decimals={1} icon={CheckCircle2} iconColor="text-emerald-600" trend={2.5} trendLabel="稳步提升" />
        <StatCard title="最高含量批次" value={maxNacl} suffix="%" decimals={1} icon={Award} iconColor="text-amber-600" trendLabel="历史最佳" />
        <StatCard title="不合格批次" value={unqualified} suffix="批" icon={XCircle} iconColor="text-rose-600" trend={-33} trendLabel="同比减少" />
      </div>

      <div className="grid grid-cols-3 gap-5">
        <PageCard title="最新检测报告" subtitle={latestTest ? `批次 ${inventories.find(i => i.harvest_id === latestTest.harvest_id)?.batchNo ?? '-'}` : '暂无数据'} className="col-span-1">
          {latestTest && (
            <div className="space-y-5">
              <div className="flex flex-col items-center">
                <div className="relative w-44 h-44">
                  <svg className="w-full h-full -rotate-90">
                    <circle cx="88" cy="88" r="70" stroke="#f1f5f9" strokeWidth="14" fill="none" />
                    <circle
                      cx="88" cy="88" r="70"
                      stroke={gaugeColor(latestTest.naclContent)}
                      strokeWidth="14" fill="none"
                      strokeLinecap="round"
                      strokeDasharray={`${(latestTest.naclContent / 100) * 440} 440`}
                      style={{ filter: `drop-shadow(0 0 8px ${gaugeColor(latestTest.naclContent)}44)` }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="text-[10px] text-slate-400 font-semibold tracking-wider">NaCl含量</div>
                    <div className="text-4xl font-bold tracking-tight leading-none mt-1" style={{ color: gaugeColor(latestTest.naclContent) }}>
                      {latestTest.naclContent}
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">%</div>
                  </div>
                </div>
                <div className="mt-2">
                  <StatusBadge status={latestTest.result} className="!text-xs !px-3 !py-1" />
                </div>
              </div>

              <div className="rounded-xl border border-slate-200/70 overflow-hidden">
                {[
                  { l: '检测员', v: latestTest.inspector, i: Activity, c: 'text-sky-600' },
                  { l: '采样日期', v: formatDate(latestTest.sampleDate), i: Clock, c: 'text-amber-600' },
                  { l: '检测日期', v: formatDate(latestTest.testDate), i: FileText, c: 'text-violet-600' },
                ].map(r => (
                  <div key={r.l} className="flex items-center gap-2.5 px-3 py-2.5 border-b last:border-b-0 border-slate-100 hover:bg-slate-50/50">
                    <r.i className={cn('w-3.5 h-3.5', r.c)} />
                    <span className="text-[11px] text-slate-500 w-16">{r.l}</span>
                    <span className="text-[12px] font-semibold text-slate-800 flex-1">{r.v}</span>
                  </div>
                ))}
              </div>

              <div className="h-44">
                <ResponsiveContainer>
                  <RadarChart data={radarData(latestTest)} outerRadius="78%">
                    <PolarGrid stroke="#e2e8f0" />
                    <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: '#64748b' }} />
                    <PolarRadiusAxis tick={false} axisLine={false} domain={[0, 100]} />
                    <Radar dataKey="standard" stroke="#cbd5e1" strokeDasharray="3 3" fill="#cbd5e1" fillOpacity={0.1} name="标准线" />
                    <Radar dataKey="value" stroke="#0ea5e9" fill="#0ea5e9" fillOpacity={0.3} strokeWidth={2} name="实测值" />
                    <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #e2e8f0', fontSize: 11 }} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </PageCard>

        <PageCard
          title="氯化钠含量趋势分析"
          subtitle="近批次含量变化与国标对比 · 灰色虚线为95%合格线"
          className="col-span-2"
          action={
            <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-sky-500 to-blue-600 text-white text-xs font-semibold shadow-sm hover:shadow-md transition-all">
              <Plus className="w-3.5 h-3.5" /> 新增检测
            </button>
          }
        >
          <div className="h-56 mb-4">
            <ResponsiveContainer>
              <LineChart data={trendData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="naclGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0ea5e9" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#0ea5e9" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="batch" tick={{ fontSize: 11, fill: '#64748b' }} tickLine={false} axisLine={false} />
                <YAxis domain={[90, 100]} tick={{ fontSize: 11, fill: '#64748b' }} tickLine={false} axisLine={false} unit="%" />
                <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #e2e8f0', fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="氯化钠" stroke="#0ea5e9" strokeWidth={2.5} dot={{ r: 4, fill: '#0ea5e9', strokeWidth: 2, stroke: 'white' }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="标准线" stroke="#94a3b8" strokeWidth={1.5} strokeDasharray="5 5" dot={false} />
                <Line type="monotone" dataKey="水分" stroke="#f59e0b" strokeWidth={2} dot={{ r: 3, fill: '#f59e0b' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div>
            <div className="text-xs font-semibold text-slate-700 mb-2.5 flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5 text-amber-600" />
              NaCl含量批次分布
            </div>
            <div className="h-36">
              <ResponsiveContainer>
                <BarChart data={naclDistribution} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#64748b' }} tickLine={false} axisLine={false} unit="批" />
                  <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #e2e8f0', fontSize: 12 }} cursor={{ fill: 'rgba(14,165,233,0.06)' }} />
                  <Bar dataKey="count" radius={[8, 8, 0, 0]} barSize={44}>
                    {naclDistribution.map((d, i) => <Cell key={i} fill={d.c} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </PageCard>
      </div>

      <PageCard
        title="质量检测台账明细表"
        subtitle="所有批次检测数据 · 包含主要质量指标"
        action={<span className="text-xs text-slate-500">共 {qualityTests.length} 条检测记录</span>}
      >
        <div className="overflow-x-auto scrollbar-thin -mx-5">
          <table className="w-full text-xs">
            <thead className="bg-slate-50/70 text-slate-600">
              <tr>
                <th className="text-left px-5 py-3 font-semibold text-[11px] uppercase tracking-wider">批次号</th>
                <th className="text-left px-5 py-3 font-semibold text-[11px] uppercase tracking-wider">池区</th>
                <th className="text-center px-5 py-3 font-semibold text-[11px] uppercase tracking-wider">采样/检测</th>
                <th className="text-right px-5 py-3 font-semibold text-[11px] uppercase tracking-wider">NaCl含量</th>
                <th className="text-right px-5 py-3 font-semibold text-[11px] uppercase tracking-wider">水分</th>
                <th className="text-right px-5 py-3 font-semibold text-[11px] uppercase tracking-wider">水不溶物</th>
                <th className="text-right px-5 py-3 font-semibold text-[11px] uppercase tracking-wider">硫酸钙</th>
                <th className="text-right px-5 py-3 font-semibold text-[11px] uppercase tracking-wider">氯化镁</th>
                <th className="text-left px-5 py-3 font-semibold text-[11px] uppercase tracking-wider">检测员</th>
                <th className="text-center px-5 py-3 font-semibold text-[11px] uppercase tracking-wider">结果</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {qualityTests.map(q => {
                const h = harvestRecords.find(x => x.id === q.harvest_id)
                const pool = brinePools.find(p => p.id === h?.pool_id)
                const inv = inventories.find(i => i.harvest_id === q.harvest_id)
                const naclPass = q.naclContent >= STANDARD.nacl
                return (
                  <tr key={q.id} className={cn('hover:bg-sky-50/30 transition-colors', !naclPass && 'bg-rose-50/30')}>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5 text-slate-400" />
                        <span className="font-mono text-[11px] font-bold text-slate-800">{inv?.batchNo ?? q.id}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-[11px] font-medium text-slate-700">{pool?.name ?? '-'}</td>
                    <td className="px-5 py-3.5 text-[11px] text-slate-500 leading-tight">
                      <div>采:{formatDate(q.sampleDate)}</div>
                      <div className="mt-0.5">检:{formatDate(q.testDate)}</div>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <span className={cn(
                        'text-sm font-bold',
                        naclPass ? 'text-emerald-600' : 'text-rose-600'
                      )}>{q.naclContent}%</span>
                      <span className="ml-1 text-[10px] text-slate-400">
                        {naclPass ? '↑' : '↓'}{(q.naclContent - STANDARD.nacl).toFixed(1)}
                      </span>
                    </td>
                    <td className={cn('px-5 py-3.5 text-right font-medium', q.moisture <= STANDARD.moisture ? 'text-slate-700' : 'text-rose-600')}>
                      {q.moisture}%
                    </td>
                    <td className={cn('px-5 py-3.5 text-right font-medium', q.insolubles <= STANDARD.insolubles ? 'text-slate-700' : 'text-rose-600')}>
                      {q.insolubles}%
                    </td>
                    <td className={cn('px-5 py-3.5 text-right font-medium', q.calciumSulfate <= STANDARD.caso4 ? 'text-slate-700' : 'text-rose-600')}>
                      {q.calciumSulfate}%
                    </td>
                    <td className={cn('px-5 py-3.5 text-right font-medium', q.magnesiumChloride <= STANDARD.mgcl2 ? 'text-slate-700' : 'text-rose-600')}>
                      {q.magnesiumChloride}%
                    </td>
                    <td className="px-5 py-3.5 text-[11px] text-slate-700 font-medium">{q.inspector}</td>
                    <td className="px-5 py-3.5 text-center">
                      {q.result === 'fail'
                        ? <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-rose-100 text-rose-700 border border-rose-200 text-[11px] font-semibold">
                            <AlertTriangle className="w-3 h-3" /> 不合格
                          </span>
                        : <StatusBadge status={q.result} />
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
