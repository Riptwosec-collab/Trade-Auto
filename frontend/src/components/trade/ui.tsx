'use client'

import React from 'react'

export function Badge({
  type,
  children,
}: {
  type: 'buy' | 'sell' | 'neutral' | 'gold' | 'purple'
  children: React.ReactNode
}) {
  const styles: Record<string, string> = {
    buy: 'bg-emerald-400/10 text-emerald-300 border border-emerald-300/25 shadow-sm shadow-emerald-500/10',
    sell: 'bg-rose-400/10 text-rose-300 border border-rose-300/25 shadow-sm shadow-rose-500/10',
    neutral: 'bg-cyan-400/10 text-cyan-300 border border-cyan-300/20',
    gold: 'bg-amber-300/10 text-amber-200 border border-amber-300/25',
    purple: 'bg-violet-400/10 text-violet-200 border border-violet-300/25',
  }

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-bold font-mono ${styles[type]}`}>
      {children}
    </span>
  )
}

export function MetricCard({
  label,
  value,
  sub,
  color,
}: {
  label: string
  value: string
  sub?: string
  color?: string
}) {
  return (
    <div className="apex-card scanner-line rounded-lg p-4 hover:border-cyan-300/30 transition-all">
      <div className="text-xs text-[#8EA3BF] uppercase tracking-widest mb-1 font-semibold">{label}</div>
      <div className={`text-xl font-bold font-mono ${color || 'text-cyan-300'}`}>{value}</div>
      {sub && <div className="text-xs text-[#8EA3BF] mt-1">{sub}</div>}
    </div>
  )
}

export function PanelTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-xs text-[#8EA3BF] uppercase tracking-widest mb-3 font-semibold flex items-center gap-2">
      <span className="h-3 w-3 rounded-sm border border-cyan-300/50 bg-cyan-300/20 shadow-sm shadow-cyan-400/30" />
      {children}
    </div>
  )
}

export function ApiNotice({
  status,
  message,
  onRetry,
}: {
  status: 'loading' | 'error' | 'success' | 'idle'
  message: string
  onRetry?: () => void
}) {
  if (status === 'success' || status === 'idle') return null

  return (
    <div className={`flex items-center justify-between gap-3 rounded-lg border p-3 text-xs backdrop-blur ${
      status === 'loading'
        ? 'border-amber-300/25 bg-amber-300/10 text-amber-200'
        : 'border-rose-300/25 bg-rose-500/10 text-rose-200'
    }`}>
      <span>{message}</span>
      {onRetry && status === 'error' && (
        <button onClick={onRetry} className="rounded-md apex-chip px-2 py-1 font-bold text-[#E8F0FF] hover:border-cyan-300/30">
          ลองใหม่
        </button>
      )}
    </div>
  )
}

export class SectionErrorBoundary extends React.Component<
  { title: string; children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  state = { hasError: false, message: '' }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error.message }
  }

  render() {
    if (!this.state.hasError) return this.props.children

    return (
      <div className="rounded-lg border border-rose-300/25 bg-rose-500/10 p-4 text-sm text-rose-100 backdrop-blur">
        <div className="font-bold mb-1">{this.props.title}</div>
        <div className="text-xs opacity-80 mb-3">{this.state.message || 'เกิดข้อผิดพลาดในส่วนนี้'}</div>
        <button
          onClick={() => this.setState({ hasError: false, message: '' })}
          className="rounded-md apex-danger px-3 py-1.5 text-xs font-bold text-white"
        >
          ลองโหลดส่วนนี้ใหม่
        </button>
      </div>
    )
  }
}

