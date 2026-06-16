'use client'

import type { ApiStatus, Lang } from './types'
import { ApiNotice, Badge, PanelTitle } from './ui'

export function RiskPanel({
  lang,
  killActive,
  killStatus,
  killError,
  onToggleKillSwitch,
}: {
  lang: Lang
  killActive: boolean
  killStatus: ApiStatus
  killError: string | null
  onToggleKillSwitch: () => void
}) {
  const text = (th: string, en: string) => (lang === 'th' ? th : en)

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="apex-card rounded-lg p-4">
          <PanelTitle>{text('ศูนย์ควบคุมความเสี่ยง', 'Risk Control Center')}</PanelTitle>
          <div className="grid grid-cols-3 gap-3 mb-4">
            {[
              { label: text('ต่อเทรด', 'Per Trade'), val: '1.0%', max: 50, color: '#FFB700' },
              { label: 'Daily Limit', val: '0.4/2%', max: 20, color: '#00E676' },
              { label: 'Weekly Limit', val: '1.1/5%', max: 22, color: '#00E676' },
            ].map(item => (
              <div key={item.label} className="apex-chip rounded-lg p-3 text-center">
                <div className="text-xs text-[#8EA3BF] mb-1">{item.label}</div>
                <div className="text-lg font-bold font-mono" style={{ color: item.color }}>{item.val}</div>
                <div className="h-1 bg-white/5 rounded-full mt-2 overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${item.max}%`, background: item.color }} />
                </div>
              </div>
            ))}
          </div>
          <div className="space-y-2 mb-4">
            {[
              { label: text('สถานะการเทรด', 'Trading Status'), status: 'NORMAL', ok: true },
              { label: text('ขาดทุนต่อเนื่อง', 'Consecutive Losses'), status: '0/3', ok: true },
              { label: text('Drawdown ปัจจุบัน', 'Current Drawdown'), status: '-3.2%', ok: false },
            ].map(item => (
              <div key={item.label} className={`flex items-center justify-between p-3 rounded-lg border ${item.ok ? 'border-green-500/20 bg-green-500/5' : 'border-yellow-500/20 bg-yellow-500/5'}`}>
                <span className="text-sm">{item.label}</span>
                <Badge type={item.ok ? 'buy' : 'gold'}>{item.status}</Badge>
              </div>
            ))}
          </div>
          <ApiNotice
            status={killStatus === 'loading' ? 'loading' : killStatus === 'error' ? 'error' : 'idle'}
            message={killStatus === 'loading'
              ? text('กำลังส่งคำสั่ง kill switch...', 'Sending kill switch request...')
              : killError || text('ส่งคำสั่ง kill switch ไม่สำเร็จ', 'Unable to update kill switch')}
            onRetry={onToggleKillSwitch}
          />
          <button
            onClick={onToggleKillSwitch}
            disabled={killStatus === 'loading'}
            className={`w-full mt-3 py-3 rounded-lg font-bold text-sm transition-all disabled:opacity-50 ${
              killActive
              ? 'apex-danger text-white'
                : 'border border-rose-300/25 bg-rose-500/10 text-rose-200'
            }`}
          >
            {killActive
              ? text('KILL SWITCH เปิดอยู่ กดเพื่อปิด', 'KILL SWITCH ON - click to turn off')
              : text('ปิดทุกโพซิชัน Kill Switch', 'Close All - Kill Switch')}
          </button>
        </div>

        <div className="apex-card rounded-lg p-4">
          <PanelTitle>{text('คำนวณขนาดโพซิชัน', 'Position Size Calculator')}</PanelTitle>
          <div className="space-y-3">
            {[
              { label: text('เงินทุน ($)', 'Capital ($)'), val: '847320' },
              { label: 'Risk % (max 3%)', val: '1' },
              { label: 'Stop Loss Distance ($)', val: '500' },
            ].map(field => (
              <div key={field.label}>
                <label className="text-xs text-[#8EA3BF] uppercase tracking-wider font-semibold">{field.label}</label>
                <input defaultValue={field.val} type="number" className="apex-input w-full mt-1 px-3 py-2 rounded-lg text-sm font-mono" />
              </div>
            ))}
            <div className="apex-chip rounded-lg p-3 space-y-2 text-sm font-mono">
              <div className="flex justify-between"><span className="text-[#8EA3BF]">{text('ความเสี่ยงสูงสุด', 'Max Risk')}</span><span className="text-rose-300">-$8,473</span></div>
              <div className="flex justify-between"><span className="text-[#8EA3BF]">{text('จำนวนหน่วย', 'Units')}</span><span className="text-cyan-300">16.95 units</span></div>
              <div className="flex justify-between"><span className="text-[#8EA3BF]">R:R</span><span className="text-emerald-300">1 : 3.0</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
