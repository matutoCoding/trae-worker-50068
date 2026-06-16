import { Bell, Search, Calendar, RefreshCw } from 'lucide-react'
import { useLocation } from 'react-router-dom'

const titles: Record<string, { title: string; subtitle: string }> = {
  '/': { title: '盐田分区管理', subtitle: '盐田池区分布 · 承包合同管理' },
  '/brine': { title: '卤水调度中心', subtitle: '浓度梯度调度 · 纳潮排淡作业' },
  '/drying': { title: '晒制记录台账', subtitle: '日晒蒸发数据 · 天气影响分析' },
  '/harvest': { title: '收盐入库管理', subtitle: '结晶收盐登记 · 原盐入库作业' },
  '/quality': { title: '质量检测中心', subtitle: '氯化钠含量检测 · 质量报告分析' },
  '/equipment': { title: '设备管理台账', subtitle: '扒盐机具管理 · 维护保养记录' },
  '/statistics': { title: '产销数据统计', subtitle: '产量统计分析 · 原盐销售数据' },
}

export default function Header() {
  const location = useLocation()
  const page = titles[location.pathname] || { title: '盐田生产管理系统', subtitle: '' }
  const now = new Date()
  const dateStr = now.toLocaleDateString('zh-CN', {
    year: 'numeric', month: 'long', day: 'numeric', weekday: 'long',
  })

  return (
    <header className="h-16 shrink-0 bg-white/80 backdrop-blur-md border-b border-slate-200/60 sticky top-0 z-20">
      <div className="h-full px-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 leading-tight tracking-tight">
              {page.title}
            </h2>
            <p className="text-xs text-slate-500 leading-tight mt-0.5 flex items-center gap-1.5">
              <Calendar className="w-3 h-3" />
              {dateStr}
              <span className="mx-1.5 text-slate-300">·</span>
              {page.subtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="搜索盐田、批次、设备..."
              className="w-64 h-9 pl-9 pr-3 rounded-lg bg-slate-100/70 border border-transparent text-sm placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-sky-300 focus:ring-2 focus:ring-sky-100 transition-all"
            />
          </div>
          <button className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-700 hover:bg-slate-100 transition-all">
            <RefreshCw className="w-4 h-4" />
          </button>
          <button className="relative w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-700 hover:bg-slate-100 transition-all">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white" />
          </button>
        </div>
      </div>
    </header>
  )
}
