import { NavLink } from 'react-router-dom'
import {
  LayoutGrid, Droplets, Sun, Factory, FlaskConical, Wrench, BarChart3, Waves
} from 'lucide-react'
import { cn } from '@/utils'

const menuItems = [
  { path: '/', label: '盐田分区', icon: LayoutGrid, desc: '池区分布与承包' },
  { path: '/brine', label: '卤水调度', icon: Droplets, desc: '浓度梯度与纳潮' },
  { path: '/drying', label: '晒制记录', icon: Sun, desc: '蒸发与天气影响' },
  { path: '/harvest', label: '收盐入库', icon: Factory, desc: '结晶收盐与入库' },
  { path: '/quality', label: '质量检测', icon: FlaskConical, desc: '氯化钠含量检测' },
  { path: '/equipment', label: '设备管理', icon: Wrench, desc: '扒盐机具台账' },
  { path: '/statistics', label: '产销统计', icon: BarChart3, desc: '产量与销售分析' },
]

export default function Sidebar() {
  return (
    <aside className="w-60 shrink-0 h-screen sticky top-0 bg-gradient-to-b from-sky-950 via-sky-900 to-sky-950 text-white flex flex-col border-r border-sky-800/50">
      <div className="px-5 py-5 border-b border-sky-800/40 flex items-center gap-3">
        <div className="relative">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-500 flex items-center justify-center shadow-lg shadow-amber-500/20">
            <Waves className="w-5 h-5 text-white" strokeWidth={2.5} />
          </div>
          <div className="absolute inset-0 rounded-xl bg-amber-400/40 animate-ripple" />
        </div>
        <div>
          <h1 className="text-base font-bold tracking-wide leading-tight">盐田生产管理</h1>
          <p className="text-[11px] text-sky-300/70 leading-tight">Salt Production System</p>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto scrollbar-thin">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              cn(
                'group relative flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200',
                isActive
                  ? 'bg-white/10 text-white shadow-inner'
                  : 'text-sky-200/80 hover:text-white hover:bg-white/5'
              )
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-r bg-gradient-to-b from-amber-400 to-amber-500" />
                )}
                <div className={cn(
                  'w-8 h-8 rounded-lg flex items-center justify-center transition-all',
                  isActive
                    ? 'bg-gradient-to-br from-amber-400/90 to-amber-500/90 shadow-md shadow-amber-500/20'
                    : 'bg-white/5 group-hover:bg-white/10'
                )}>
                  <item.icon className="w-4 h-4" strokeWidth={2} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium leading-tight">{item.label}</div>
                  <div className={cn(
                    'text-[10.5px] leading-tight mt-0.5 transition-colors',
                    isActive ? 'text-amber-200/80' : 'text-sky-300/50 group-hover:text-sky-200/70'
                  )}>
                    {item.desc}
                  </div>
                </div>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="px-4 py-4 border-t border-sky-800/40">
        <div className="rounded-xl bg-white/5 p-3 border border-white/5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white text-xs font-bold">
              场
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-semibold truncate">场长 · 管理员</div>
              <div className="text-[10.5px] text-sky-300/60">在线 · 权限全开</div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}
