import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  return d.toLocaleDateString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit' })
}

export function formatNumber(num: number, decimals = 0): string {
  return num.toLocaleString('zh-CN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
}

export function formatCurrency(num: number): string {
  return '¥' + num.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

export function getStatusColor(status: string): string {
  const map: Record<string, string> = {
    active: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    inactive: 'bg-zinc-100 text-zinc-600 border-zinc-200',
    maintenance: 'bg-amber-100 text-amber-700 border-amber-200',
    expired: 'bg-rose-100 text-rose-700 border-rose-200',
    pending: 'bg-sky-100 text-sky-700 border-sky-200',
    working: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    idle: 'bg-zinc-100 text-zinc-600 border-zinc-200',
    broken: 'bg-rose-100 text-rose-700 border-rose-200',
    pass: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    fail: 'bg-rose-100 text-rose-700 border-rose-200',
    stored: 'bg-sky-100 text-sky-700 border-sky-200',
    selling: 'bg-amber-100 text-amber-700 border-amber-200',
    sold: 'bg-zinc-100 text-zinc-600 border-zinc-200',
    ordered: 'bg-sky-100 text-sky-700 border-sky-200',
    delivering: 'bg-violet-100 text-violet-700 border-violet-200',
    completed: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    cancelled: 'bg-zinc-100 text-zinc-600 border-zinc-200',
    filling: 'bg-cyan-100 text-cyan-700 border-cyan-200',
    evaporating: 'bg-sky-100 text-sky-700 border-sky-200',
    crystallizing: 'bg-amber-100 text-amber-700 border-amber-200',
    harvested: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    empty: 'bg-zinc-100 text-zinc-600 border-zinc-200',
  }
  return map[status] || 'bg-zinc-100 text-zinc-600 border-zinc-200'
}

export function getStatusText(status: string): string {
  const map: Record<string, string> = {
    active: '运行中',
    inactive: '停用',
    maintenance: '维护中',
    expired: '已到期',
    pending: '待处理',
    working: '作业中',
    idle: '空闲',
    broken: '故障',
    pass: '合格',
    fail: '不合格',
    stored: '在库',
    selling: '售卖中',
    sold: '已售出',
    ordered: '已下单',
    delivering: '配送中',
    completed: '已完成',
    cancelled: '已取消',
    filling: '纳潮中',
    evaporating: '蒸发中',
    crystallizing: '结晶中',
    harvested: '已收盐',
    empty: '空置',
    intake: '纳潮进水',
    discharge: '排淡排水',
    transfer_in: '转入',
    transfer_out: '转出',
    primary: '初级蒸发池',
    secondary: '中级浓缩池',
    adjustment: '高级调节池',
    crystallization: '结晶池',
    harvester: '扒盐机',
    conveyor: '传送带',
    pump: '抽水泵',
    truck: '运盐卡车',
    other: '其他设备',
    routine: '常规保养',
    repair: '故障维修',
    inspection: '检查',
    overhaul: '大修',
  }
  return map[status] || status
}

export function getOperationColor(op: string): string {
  const map: Record<string, string> = {
    intake: 'bg-cyan-500',
    discharge: 'bg-slate-500',
    transfer_in: 'bg-emerald-500',
    transfer_out: 'bg-amber-500',
  }
  return map[op] || 'bg-zinc-500'
}
