'use client'

import type { Lang } from './types'
import { MetricCard, PanelTitle } from './ui'

export function PortfolioPanel({ lang }: { lang: Lang }) {
  const text = (th: string, en: string) => (lang === 'th' ? th : en)

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <MetricCard label={text('มูลค่ารวม', 'Total Value')} value="$847,320" color="text-blue-400" />
        <MetricCard label={text('กำไรรวม', 'Total Gain')} value="+$147,320" color="text-green-400" />
        <MetricCard label={text('เงินสด', 'Cash')} value="$212,450" />
        <MetricCard label="Beta" value="0.84" color="text-cyan-400" />
      </div>
      <div className="apex-card rounded-lg p-4">
        <PanelTitle>{text('สัดส่วนสินทรัพย์', 'Asset Allocation')}</PanelTitle>
        <div className="space-y-4">
          {[
            { label: text('หุ้น', 'Stocks'), pct: 45, value: '$381,294', color: '#3D7BFF' },
            { label: 'Crypto', pct: 30, value: '$254,196', color: '#A855F7' },
            { label: 'Forex', pct: 15, value: '$127,098', color: '#FFB700' },
            { label: text('เงินสด', 'Cash'), pct: 10, value: '$84,732', color: '#7A8FA6' },
          ].map(asset => (
            <div key={asset.label}>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-semibold">{asset.label}</span>
                <span className="font-mono" style={{ color: asset.color }}>{asset.pct}% · {asset.value}</span>
              </div>
              <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full rounded-full transition-all" style={{ width: `${asset.pct}%`, background: asset.color }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
