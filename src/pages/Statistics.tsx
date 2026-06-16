import { useMemo } from 'react'
import {
  BarChart3, TrendingUp, DollarSign, Package, Users,
  ArrowUpRight, ArrowDownRight, ShoppingCart, Building2,
  Calendar, Award, PieChart, Target, Activity, LineChart as LineChartIcon,
} from 'lucide-react'
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend, PieChart, Pie, Cell, ComposedChart, Area,
} from 'recharts'
import { useAppStore } from '@/store'
import StatCard from '@/components/Cards/StatCard'
import PageCard from '@/components/Cards/PageCard'
import StatusBadge from '@/components/Cards/StatusBadge'
import { cn, formatDate, formatCurrency, formatNumber } from '@/utils'

const COLORS = ['#0ea5e9', '#f59e0b', '#10b981', '#8b5cf6', '#ef4444', '#14b8a6', '#ec4899']

export default function Statistics() {
  const { monthlyProduction, fieldProduction, harvestRecords, salesOrders, saltFields, contracts, inventories, qualityTests } = useAppStore()

  const totalYearProduce = monthlyProduction.reduce((s, m) => s + m.产量, 0)
  const totalYearSold = monthlyProduction.reduce((s, m) => s + m.销量, 0)
  const totalRevenue = salesOrders.reduce((s, o) => s + o.totalAmount, 0)
  const inventoryValue = inventories.reduce((s, i) => s + i.quantity * 500, 0)

  const topCustomers = useMemo(() => {
    const map = new Map<string, { quantity: number; amount: number; count: number }>()
    salesOrders.forEach(o => {
      const cur = map.get(o.customer) || { quantity: 0, amount: 0, count: 0 }
      cur.quantity += o.quantity
      cur.amount += o.totalAmount
      cur.count += 1
      map.set(o.customer, cur)
    })
    return Array.from(map.entries()).map(([name, v]) => ({ name, ...v })).sort((a, b) => b.amount - a.amount)
  }, [salesOrders])

  const fieldEfficiency = useMemo(() =>
    fieldProduction.map(f => ({
      ...f,
      亩产: +(f.产量 / f.面积).toFixed(1),
    })).sort((a, b) => b.亩产 - a.亩产)
  , [fieldProduction])

  const qualityTrend = qualityTests.length ? useMemo(() => {
    const qArr = [...qualityTests].reverse()
    let sum = 0
    return qArr.map((q, i) => {
      sum += q.naclContent
      return {
        批次: `第${qArr.length - i}批`,
        NaCl: q.naclContent,
        移动平均: +(sum / (i + 1)).toFixed(2),
      }
    })
  }, [qualityTests]) : []

  const contractDistribution = useMemo(() => {
    const active = contracts.filter(c => c.status === 'active').reduce((s, c) => s + c.fee, 0)
    const expired = contracts.filter(c => c.status === 'expired').reduce((s, c) => s + c.fee, 0)
    return [
      { name: '执行中合同', value: active, color: '#10b981' },
      { name: '已到期合同', value: expired, color: '#94a3b8' },
    ].filter(d => d.value > 0)
  }, [contracts])

  return (
    <div className="space-y-5">
      <div className="relative overflow-hidden rounded-3xl p-6 bg-gradient-to-br from-slate-900 via-slate-800 to-sky-950 border border-white/5 shadow-2xl">
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-gradient-to-br from-amber-400/15 to-transparent blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-gradient-to-br from-sky-400/15 to-transparent blur-3xl" />
        <div className="relative">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="flex items-center gap-2 text-white/70 text-xs font-semibold tracking-wider uppercase">
                <Award className="w-4 h-4 text-amber-400" />
                年度产销数据总览 · 大屏展示
              </div>
              <h2 className="text-2xl font-bold text-white mt-1.5 tracking-tight">盐田晒盐生产经营数据中心</h2>
            </div>
            <div className="text-right">
              <div className="text-[11px] text-white/50">数据更新时间</div>
              <div className="text-xs text-white/80 font-mono">{formatDate(new Date().toISOString().split('T')[0])} · 实时</div>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-4">
            {[
              { label: '全年总产量', v: totalYearProduce, u: '吨', i: Package, c: 'from-sky-400/90 to-blue-500/90', t: '+12.5%' },
              { label: '全年总销量', v: totalYearSold, u: '吨', i: ShoppingCart, c: 'from-emerald-400/90 to-teal-500/90', t: '+15.2%' },
              { label: '累计营业收入', v: totalRevenue, u: '元', i: DollarSign, c: 'from-amber-400/90 to-orange-500/90', t: '+18.7%' },
              { label: '在库预估价值', v: inventoryValue, u: '元', i: Building2, c: 'from-violet-400/90 to-indigo-500/90', t: '+5.8%' },
            ].map(m => (
              <div key={m.label} className="relative rounded-2xl p-4 bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/[0.08] transition-all">
                <div className="flex items-start justify-between mb-3">
                  <div className={cn('w-10 h-10 rounded-xl bg-gradient-to-br shadow-lg flex items-center justify-center text-white', m.c)}>
                    <m.i className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 text-[10.5px] font-semibold">
                    <ArrowUpRight className="w-3 h-3" /> {m.t}
                  </div>
                </div>
                <div className="text-3xl font-bold text-white tracking-tight animate-count">{formatNumber(Number.isInteger(m.v) ? m.v : m.v, 2).slice(0, -3).length > 4 ? formatNumber(Math.round(m.v / 10000)) + '万' : formatNumber(Math.round(m.v))}<span className="text-sm text-white/50 font-normal ml-1">{m.u}</span></div>
                <div className="text-[11px] text-white/60 mt-1">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-5">
        <PageCard
          title="月度产量销量趋势"
          subtitle="全年各月产销量与蒸发量对比"
          className="col-span-2"
          action={
            <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
              <LineChartIcon className="w-3.5 h-3.5" />
              全年12个月
            </div>
          }
        >
          <div className="h-64">
            <ResponsiveContainer>
              <ComposedChart data={monthlyProduction} margin={{ top: 10, right: 20, left: -15, bottom: 0 }}>
                <defs>
                  <linearGradient id="pv1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0ea5e9" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#0ea5e9" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="pv2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748b' }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} tickLine={false} axisLine={false} unit="t" />
                <YAxis yAxisId="r" orientation="right" tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', boxShadow: '0 8px 24px -8px rgba(15,23,42,0.15)', fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} iconType="circle" />
                <Area type="monotone" dataKey="产量" stroke="#0ea5e9" strokeWidth={2.5} fill="url(#pv1)" />
                <Area type="monotone" dataKey="销量" stroke="#10b981" strokeWidth={2.5} fill="url(#pv2)" />
                <Line yAxisId="r" type="monotone" dataKey="蒸发量" stroke="#f59e0b" strokeWidth={2} dot={{ r: 3, fill: '#f59e0b' }} strokeDasharray="4 3" />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </PageCard>

        <div className="space-y-5">
          <PageCard title="承包收入分布" subtitle="合同状态金额分布">
            <div className="h-40">
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={contractDistribution} dataKey="value" nameKey="name" innerRadius={32} outerRadius={55} paddingAngle={5}>
                    {contractDistribution.map((d, i) => <Cell key={i} fill={d.color} stroke="white" strokeWidth={2} />)}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #e2e8f0', fontSize: 11 }} formatter={(v: number) => formatCurrency(v)} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-1.5 mt-1">
              {contractDistribution.map(d => {
                const total = contractDistribution.reduce((s, x) => s + x.value, 0)
                return (
                  <div key={d.name} className="flex items-center justify-between text-[11px]">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-sm" style={{ background: d.color }} />
                      <span className="text-slate-600">{d.name}</span>
                    </div>
                    <span className="font-semibold text-slate-800">{(d.value / total * 100).toFixed(0)}%</span>
                  </div>
                )
              })}
            </div>
          </PageCard>

          <PageCard title="质量趋势 · NaCl移动平均" subtitle="批次合格率走势">
            <div className="h-40">
              <ResponsiveContainer>
                <LineChart data={qualityTrend} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="批次" tick={{ fontSize: 10, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
                  <YAxis domain={[90, 100]} tick={{ fontSize: 10, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #e2e8f0', fontSize: 11 }} />
                  <Line type="monotone" dataKey="NaCl" stroke="#0ea5e9" strokeWidth={2} dot={{ r: 3, fill: '#0ea5e9' }} opacity={0.5} />
                  <Line type="monotone" dataKey="移动平均" stroke="#8b5cf6" strokeWidth={2.5} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </PageCard>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-5">
        <PageCard
          title="各盐区亩产效率对比"
          subtitle="单位公顷产量排名与面积对比"
          className="col-span-1"
          action={<span className="flex items-center gap-1 text-[11px] text-emerald-600"><Target className="w-3 h-3" /> 效率榜</span>}
        >
          <div className="space-y-2.5">
            {fieldEfficiency.map((f, idx) => {
              const max = Math.max(...fieldEfficiency.map(x => x.亩产))
              const pct = (f.亩产 / max) * 100
              return (
                <div key={f.name} className="group p-2.5 rounded-xl border border-slate-100 hover:border-sky-200 hover:bg-sky-50/30 transition-all">
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <div className={cn(
                      'w-7 h-7 shrink-0 rounded-lg flex items-center justify-center text-xs font-bold',
                      idx === 0 ? 'bg-gradient-to-br from-amber-400 to-orange-500 text-white'
                      : idx === 1 ? 'bg-gradient-to-br from-slate-300 to-slate-400 text-white'
                      : idx === 2 ? 'bg-gradient-to-br from-amber-600/80 to-amber-700 text-white'
                      : 'bg-slate-100 text-slate-500'
                    )}>
                      {idx + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-semibold text-slate-800 truncate">{f.name}</div>
                      <div className="text-[10px] text-slate-400">面积 {f.面积} 公顷 · 总产 {f.产量}吨</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-sky-600 leading-none">{f.亩产}</div>
                      <div className="text-[10px] text-slate-400">吨/公顷</div>
                    </div>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-sky-400 to-blue-500 transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </PageCard>

        <PageCard
          title="盐区产量分布柱状图"
          subtitle="各场实际产量与面积规模"
          className="col-span-2"
        >
          <div className="h-72">
            <ResponsiveContainer>
              <BarChart data={fieldProduction} margin={{ top: 5, right: 20, left: -15, bottom: 0 }}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0ea5e9" />
                    <stop offset="100%" stopColor="#0284c7" />
                  </linearGradient>
                  <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f59e0b" />
                    <stop offset="100%" stopColor="#d97706" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} tickLine={false} axisLine={false} unit="t" />
                <YAxis yAxisId="r" orientation="right" tick={{ fontSize: 11, fill: '#f59e0b' }} tickLine={false} axisLine={false} unit="万㎡" />
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', boxShadow: '0 8px 24px -8px rgba(15,23,42,0.12)', fontSize: 12 }} cursor={{ fill: 'rgba(14,165,233,0.05)' }} />
                <Legend wrapperStyle={{ fontSize: 12, paddingTop: 10 }} />
                <Bar dataKey="产量" fill="url(#g1)" radius={[8, 8, 0, 0]} barSize={30} name="产量(吨)" />
                <Bar yAxisId="r" dataKey="面积" fill="url(#g2)" radius={[8, 8, 0, 0]} barSize={30} name="面积(万㎡)" opacity={0.8} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </PageCard>
      </div>

      <PageCard
        title="原盐销售订单明细"
        subtitle="历史销售订单 · 客户与出库记录"
        action={
          <div className="flex items-center gap-3 text-xs">
            <span className="text-slate-500">订单总数: <span className="font-bold text-slate-900">{salesOrders.length}</span></span>
            <span className="text-slate-500">总金额: <span className="font-bold text-emerald-600">{formatCurrency(totalRevenue)}</span></span>
          </div>
        }
      >
        <div className="overflow-x-auto scrollbar-thin -mx-5">
          <table className="w-full text-xs">
            <thead className="bg-slate-50/70 text-slate-600">
              <tr>
                <th className="text-left px-5 py-3 font-semibold text-[11px] uppercase tracking-wider">订单号</th>
                <th className="text-left px-5 py-3 font-semibold text-[11px] uppercase tracking-wider">客户名称</th>
                <th className="text-right px-5 py-3 font-semibold text-[11px] uppercase tracking-wider">数量</th>
                <th className="text-right px-5 py-3 font-semibold text-[11px] uppercase tracking-wider">单价</th>
                <th className="text-right px-5 py-3 font-semibold text-[11px] uppercase tracking-wider">总金额</th>
                <th className="text-center px-5 py-3 font-semibold text-[11px] uppercase tracking-wider">下单日期</th>
                <th className="text-center px-5 py-3 font-semibold text-[11px] uppercase tracking-wider">交货日期</th>
                <th className="text-center px-5 py-3 font-semibold text-[11px] uppercase tracking-wider">状态</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {salesOrders.map((o, i) => (
                <tr key={o.id} className="hover:bg-emerald-50/30 transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-50 to-teal-100 flex items-center justify-center text-emerald-600 text-xs font-bold">
                        {i + 1}
                      </span>
                      <span className="font-mono text-[11px] font-bold text-slate-800">SO-{o.id.toUpperCase().padStart(4, '0')}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <div>
                      <div className="text-[11.5px] font-semibold text-slate-800 flex items-center gap-1.5">
                        <Building2 className="w-3 h-3 text-slate-400" />
                        {o.customer}
                      </div>
                      <div className="text-[10.5px] text-slate-400 mt-0.5">联系: {o.customerContact}</div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-right font-semibold text-sky-700">{o.quantity} <span className="text-slate-400 font-normal">吨</span></td>
                  <td className="px-5 py-3.5 text-right text-slate-600">{formatCurrency(o.unitPrice)}/吨</td>
                  <td className="px-5 py-3.5 text-right">
                    <span className="text-sm font-bold text-emerald-600">{formatCurrency(o.totalAmount)}</span>
                  </td>
                  <td className="px-5 py-3.5 text-center text-[11px] text-slate-600">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-slate-400" />{formatDate(o.orderDate)}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-center text-[11px] text-slate-700 font-medium">{formatDate(o.deliveryDate)}</td>
                  <td className="px-5 py-3.5 text-center">
                    <StatusBadge status={o.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {topCustomers.length > 0 && (
          <div className="mt-5 pt-5 border-t border-slate-100">
            <div className="text-xs font-semibold text-slate-700 mb-3 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-amber-600" />
              主要客户排名（按销售金额）
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {topCustomers.map((c, i) => (
                <div key={c.name} className="rounded-xl p-3.5 bg-gradient-to-br from-slate-50 to-amber-50/40 border border-amber-100/50 hover:shadow-md transition-all">
                  <div className="flex items-center gap-2 mb-2">
                    <div className={cn(
                      'w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white',
                      i === 0 && 'bg-gradient-to-br from-amber-400 to-orange-500',
                      i === 1 && 'bg-gradient-to-br from-slate-400 to-slate-500',
                      i === 2 && 'bg-gradient-to-br from-amber-700 to-amber-800',
                      i > 2 && 'bg-gradient-to-br from-slate-400 to-slate-500',
                    )}>{i + 1}</div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[11px] font-semibold text-slate-800 truncate">{c.name}</div>
                      <div className="text-[10px] text-slate-400">{c.count}笔订单</div>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10.5px]">
                      <span className="text-slate-500">采购量</span>
                      <span className="font-semibold text-slate-700">{c.quantity}吨</span>
                    </div>
                    <div className="flex justify-between text-[10.5px]">
                      <span className="text-slate-500">合作额</span>
                      <span className="font-bold text-emerald-600">{formatCurrency(c.amount)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </PageCard>
    </div>
  )
}
