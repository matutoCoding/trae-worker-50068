import { useMemo } from 'react'
import {
  Sun, CloudRain, Thermometer, Wind, Cloud, Droplets, Eye,
  CalendarDays, TrendingUp, AlertTriangle, Sparkles, Umbrella, Gauge
} from 'lucide-react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area, BarChart, Bar, Legend, ComposedChart,
} from 'recharts'
import { useAppStore } from '@/store'
import StatCard from '@/components/Cards/StatCard'
import PageCard from '@/components/Cards/PageCard'
import { cn, formatNumber, formatDate } from '@/utils'

export default function DryingRecords() {
  const { evaporationRecords, brinePools } = useAppStore()

  const poolGrouped = useMemo(() => {
    const map = new Map<string, typeof evaporationRecords>()
    evaporationRecords.forEach(r => {
      const list = map.get(r.pool_id) || []
      list.push(r)
      map.set(r.pool_id, list)
    })
    return map
  }, [evaporationRecords])

  const last30 = useMemo(() => {
    const byDate = new Map<string, { evaporation: number; temperature: number; humidity: number; sunlight: number; rainfall: number; windSpeed: number; count: number }>()
    evaporationRecords.forEach(r => {
      const cur = byDate.get(r.date) || { evaporation: 0, temperature: 0, humidity: 0, sunlight: 0, rainfall: 0, windSpeed: 0, count: 0 }
      cur.evaporation += r.evaporation
      cur.temperature += r.temperature
      cur.humidity += r.humidity
      cur.sunlight += r.sunlight
      cur.rainfall = Math.max(cur.rainfall, r.rainfall)
      cur.windSpeed += r.windSpeed
      cur.count++
      byDate.set(r.date, cur)
    })
    return Array.from(byDate.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .slice(-30)
      .map(([date, v]) => ({
        date: date.slice(5),
        蒸发量: +(v.evaporation / v.count).toFixed(1),
        气温: +(v.temperature / v.count).toFixed(1),
        湿度: +(v.humidity / v.count).toFixed(0),
        日照: +(v.sunlight / v.count).toFixed(1),
        降雨: +v.rainfall.toFixed(1),
        风速: +(v.windSpeed / v.count).toFixed(1),
      }))
  }, [evaporationRecords])

  const today = last30[last30.length - 1] || {}
  const avgEvap = evaporationRecords.reduce((s, r) => s + r.evaporation, 0) / (evaporationRecords.length || 1)
  const totalRainfall = evaporationRecords.reduce((s, r) => s + r.rainfall, 0)
  const sunnyDays = last30.filter(d => (d.日照 ?? 0) >= 6).length

  const impactAnalysis = useMemo(() => {
    const good = evaporationRecords.filter(r => r.sunlight >= 7 && r.rainfall < 1 && r.humidity <= 65).length
    const moderate = evaporationRecords.filter(r => r.sunlight >= 4 && r.rainfall < 5).length - good
    const bad = evaporationRecords.length - good - moderate
    return [
      { name: '适宜晒制', value: good, color: '#10b981' },
      { name: '条件一般', value: moderate, color: '#f59e0b' },
      { name: '不利天气', value: bad, color: '#ef4444' },
    ]
  }, [evaporationRecords])

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-5 gap-4">
        <StatCard title="今日蒸发量" value={today.蒸发量 ?? 0} unit="mm" decimals={1} icon={Droplets} iconColor="text-sky-600" trend={12.4} trendLabel="高于日均" />
        <StatCard title="平均气温" value={today.气温 ?? 0} unit="°C" decimals={1} icon={Thermometer} iconColor="text-amber-600" trend={3.1} trendLabel="较昨日" />
        <StatCard title="日照时长" value={today.日照 ?? 0} unit="h" decimals={1} icon={Sun} iconColor="text-violet-600" trend={22} trendLabel="晴天日" />
        <StatCard title="30日累计降雨" value={totalRainfall} unit="mm" decimals={1} icon={CloudRain} iconColor="text-teal-600" trend={-15} trendLabel="较上月" />
        <StatCard title="适宜晒制天数" value={sunnyDays} suffix={`/${last30.length}天`} icon={Sparkles} iconColor="text-emerald-600" trendLabel="本月晴好率" />
      </div>

      <PageCard
        title="近30日日晒蒸发与气象数据"
        subtitle="蒸发量、气温、湿度、日照的变化趋势 · 支持点击图例筛选"
        action={
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <CalendarDays className="w-3.5 h-3.5" />
            最近30天
          </div>
        }
      >
        <div className="h-72 w-full">
          <ResponsiveContainer>
            <ComposedChart data={last30} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="evaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0ea5e9" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="#0ea5e9" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="sunGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#64748b' }} tickLine={false} axisLine={false} />
              <YAxis yAxisId="left" tick={{ fontSize: 11, fill: '#64748b' }} tickLine={false} axisLine={false} />
              <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: '#64748b' }} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', boxShadow: '0 8px 24px -8px rgba(15,23,42,0.12)', fontSize: 12 }}
                labelStyle={{ fontWeight: 600, color: '#0f172a', marginBottom: 4 }}
              />
              <Legend wrapperStyle={{ paddingTop: 12, fontSize: 12 }} iconType="circle" />
              <Area yAxisId="left" type="monotone" dataKey="蒸发量" stroke="#0ea5e9" strokeWidth={2.5} fill="url(#evaGrad)" name="平均蒸发(mm)" />
              <Line yAxisId="right" type="monotone" dataKey="气温" stroke="#f97316" strokeWidth={2} dot={{ r: 2, fill: '#f97316' }} name="平均气温(°C)" />
              <Line yAxisId="right" type="monotone" dataKey="日照" stroke="#f59e0b" strokeWidth={2} dot={{ r: 2, fill: '#f59e0b' }} name="日照(h)" />
              <Bar yAxisId="left" dataKey="降雨" fill="#94a3b8" barSize={8} radius={[4, 4, 0, 0]} name="降雨量(mm)" opacity={0.5} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </PageCard>

      <div className="grid grid-cols-3 gap-5">
        <PageCard
          title="天气对晒制影响分析"
          subtitle="按气象条件评估晒制适宜度"
          className="col-span-1"
        >
          <div className="space-y-4">
            {impactAnalysis.map(item => {
              const total = impactAnalysis.reduce((s, x) => s + x.value, 0)
              const pct = total ? (item.value / total * 100) : 0
              return (
                <div key={item.name}>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ background: item.color }} />
                      <span className="text-xs font-semibold text-slate-700">{item.name}</span>
                    </div>
                    <div className="text-xs">
                      <span className="font-bold text-slate-900">{item.value}</span>
                      <span className="text-slate-400 ml-1">({pct.toFixed(0)}%)</span>
                    </div>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: item.color }} />
                  </div>
                </div>
              )
            })}

            <div className="rounded-xl p-4 bg-gradient-to-br from-sky-50 via-cyan-50 to-emerald-50/60 border border-sky-100/60 mt-4">
              <div className="text-xs font-bold text-slate-700 mb-2 flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                晒制适宜指数
              </div>
              <div className="flex items-end gap-3">
                <div className="flex-1">
                  <div className="flex items-center justify-between text-[10.5px] text-slate-500 mb-1">
                    <span>很不适宜</span><span>非常适宜</span>
                  </div>
                  <div className="h-3 rounded-full bg-gradient-to-r from-rose-400 via-amber-400 to-emerald-500 relative overflow-hidden">
                    <div className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white border-2 border-slate-700 shadow-lg" style={{ left: '72%' }} />
                  </div>
                </div>
              </div>
              <div className="flex items-baseline justify-between mt-3">
                <span className="text-3xl font-bold text-slate-900 leading-none">72<span className="text-sm text-slate-400 font-medium">/100</span></span>
                <span className="text-[11px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md font-semibold">良好</span>
              </div>
            </div>

            <div className="rounded-xl p-3 border border-amber-200/60 bg-amber-50/60 flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <div className="text-[11px] font-bold text-amber-800">天气预警提示</div>
                <div className="text-[10.5px] text-amber-700/80 mt-0.5 leading-relaxed">
                  未来48小时内有雷阵雨，建议提前做好卤水覆盖，防止雨水稀释，必要时转输至高浓度池。
                </div>
              </div>
            </div>
          </div>
        </PageCard>

        <PageCard
          title="各池区蒸发记录"
          subtitle="近7日各池区蒸发量对比"
          className="col-span-2"
          action={
            <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
              <Gauge className="w-3.5 h-3.5" />
              日均 {avgEvap.toFixed(1)}mm
            </div>
          }
        >
          <div className="h-64 mb-4">
            <ResponsiveContainer>
              <BarChart
                data={Array.from(poolGrouped.entries()).map(([pid, recs]) => ({
                  name: brinePools.find(p => p.id === pid)?.name?.replace(/东场.池|西场.池/, '') ?? pid,
                  '7日日均': +(recs.slice(-7).reduce((s, r) => s + r.evaporation, 0) / Math.min(recs.length, 7)).toFixed(1),
                  '30日日均': +(recs.reduce((s, r) => s + r.evaporation, 0) / recs.length).toFixed(1),
                }))}
                margin={{ top: 5, right: 10, left: -10, bottom: 30 }}
              >
                <defs>
                  <linearGradient id="b1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0ea5e9" />
                    <stop offset="100%" stopColor="#0284c7" />
                  </linearGradient>
                  <linearGradient id="b2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f59e0b" />
                    <stop offset="100%" stopColor="#d97706" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#64748b' }} tickLine={false} axisLine={false} angle={-15} textAnchor="end" height={40} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} tickLine={false} axisLine={false} unit="mm" />
                <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #e2e8f0', fontSize: 12 }} cursor={{ fill: 'rgba(14,165,233,0.06)' }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="7日日均" fill="url(#b1)" radius={[6, 6, 0, 0]} barSize={22} />
                <Bar dataKey="30日日均" fill="url(#b2)" radius={[6, 6, 0, 0]} barSize={22} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="max-h-56 overflow-y-auto scrollbar-thin pr-1">
            <table className="w-full text-xs">
              <thead className="sticky top-0 bg-slate-50/90 backdrop-blur-sm">
                <tr className="text-slate-600">
                  <th className="text-left py-2 px-3 font-semibold">池区名称</th>
                  <th className="text-center py-2 px-3 font-semibold">日期</th>
                  <th className="text-right py-2 px-3 font-semibold">蒸发量</th>
                  <th className="text-right py-2 px-3 font-semibold">气温</th>
                  <th className="text-right py-2 px-3 font-semibold">湿度</th>
                  <th className="text-right py-2 px-3 font-semibold">日照</th>
                  <th className="text-right py-2 px-3 font-semibold">天气</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {evaporationRecords.slice(-20).reverse().map(r => {
                  const pool = brinePools.find(p => p.id === r.pool_id)
                  const weatherIcon = r.rainfall > 5 ? Umbrella : r.sunlight >= 7 ? Sun : Cloud
                  const weatherColor = r.rainfall > 5 ? 'text-slate-500' : r.sunlight >= 7 ? 'text-amber-500' : 'text-slate-400'
                  return (
                    <tr key={r.id} className="hover:bg-sky-50/30">
                      <td className="py-2 px-3 font-medium text-slate-800">{pool?.name}</td>
                      <td className="py-2 px-3 text-center text-slate-500">{formatDate(r.date)}</td>
                      <td className="py-2 px-3 text-right font-semibold text-sky-600">{r.evaporation} mm</td>
                      <td className="py-2 px-3 text-right text-slate-700">{r.temperature}°C</td>
                      <td className="py-2 px-3 text-right text-slate-600">{r.humidity}%</td>
                      <td className="py-2 px-3 text-right text-slate-700">{r.sunlight} h</td>
                      <td className="py-2 px-3 text-right">
                        <weatherIcon className={cn('w-4 h-4 inline', weatherColor)} />
                        <span className="ml-1 text-[11px] text-slate-500">{r.windSpeed}m/s</span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </PageCard>
      </div>
    </div>
  )
}
