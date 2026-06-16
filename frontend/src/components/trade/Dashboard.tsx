'use client'

import type { Lang } from './types'
import { MOCK_POSITIONS } from './data'
import { Badge, MetricCard, PanelTitle } from './ui'

export function Dashboard({ lang }: { lang: Lang }) {
  const text = (th: string, en: string) => (lang === 'th' ? th : en)

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        <MetricCard label={text('มูลค่าพอร์ต', 'Portfolio')} value="$847,320" sub="▲ +2.34% today" color="text-blue-400" />
        <MetricCard label="Daily P&L" value="+$19,430" color="text-green-400" sub="+$54,180 MTD" />
        <MetricCard label="Win Rate" value="67.4%" color="text-yellow-400" sub="Profit Factor: 2.31" />
        <MetricCard label="Sharpe Ratio" value="1.84" color="text-cyan-400" sub="Sortino: 2.12" />
        <MetricCard label={text('โพซิชันเปิด', 'Positions')} value="7" color="text-purple-400" sub={`${text('ความเสี่ยง', 'Risk')}: $3,240`} />
        <MetricCard label="Max Drawdown" value="-3.2%" color="text-red-400" sub="Limit: -8.5%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="apex-card rounded-lg p-4 lg:col-span-2">
          <PanelTitle>{text('ฮีตแมปตลาด', 'Market Heatmap')}</PanelTitle>
          <div className="grid grid-cols-5 gap-2">
            {[
              { s: 'NVDA', p: '+3.21%', v: 0.35 },
              { s: 'BTC', p: '+2.34%', v: 0.5 },
              { s: 'AAPL', p: '+0.92%', v: 0.2 },
              { s: 'TSLA', p: '-1.42%', v: -0.2 },
              { s: 'META', p: '-2.10%', v: -0.35 },
              { s: 'SOL', p: '+4.12%', v: 0.4 },
              { s: 'ETH', p: '+1.82%', v: 0.25 },
              { s: 'MSFT', p: '+0.43%', v: 0.12 },
              { s: 'AMZN', p: '-0.28%', v: -0.1 },
              { s: 'AMD', p: '-3.10%', v: -0.45 },
            ].map(item => (
              <div
                key={item.s}
                className="p-2 rounded-lg text-center cursor-pointer hover:scale-105 transition-transform border border-transparent hover:border-white/10"
                style={{
                  background: item.v > 0
                    ? `rgba(0,230,118,${Math.abs(item.v) * 0.6})`
                    : `rgba(255,69,96,${Math.abs(item.v) * 0.6})`,
                }}
              >
                <div className="text-xs font-bold">{item.s}</div>
                <div className={`text-xs font-mono ${item.v > 0 ? 'text-green-300' : 'text-red-300'}`}>{item.p}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="apex-card rounded-lg p-4">
          <PanelTitle>{text('ข่าวตลาด', 'Market News')}</PanelTitle>
          {[
            { tag: 'Bullish', type: 'buy' as const, headline: text('Fed คงดอกเบี้ย ตลาดตอบรับบวก', 'Fed holds rates, risk assets firm'), time: '2h ago' },
            { tag: 'Earnings', type: 'neutral' as const, headline: 'NVDA Q1 2025 กำไรเกิน +42% YoY', time: '4h ago' },
            { tag: 'Crypto', type: 'purple' as const, headline: text('BTC ทดสอบแนวต้าน $110K', 'BTC tests $110K resistance'), time: '5h ago' },
            { tag: 'Risk', type: 'sell' as const, headline: text('CPI สูงกว่าคาด USD แข็งค่า', 'Hot CPI lifts USD'), time: '6h ago' },
          ].map((item, index) => (
            <div key={index} className="py-2 border-b border-white/10 last:border-0">
              <div className="flex items-center justify-between mb-1">
                <Badge type={item.type}>{item.tag}</Badge>
                <span className="text-xs text-[#8EA3BF]">{item.time}</span>
              </div>
              <div className="text-sm leading-snug">{item.headline}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="apex-card rounded-lg p-4">
        <PanelTitle>{text('โพซิชันที่เปิดอยู่', 'Open Positions')}</PanelTitle>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-xs text-[#8EA3BF] uppercase">
              <tr>
                <th className="py-2 text-left">Symbol</th>
                <th className="py-2 text-left">Market</th>
                <th className="py-2 text-left">Side</th>
                <th className="py-2 text-right">Qty</th>
                <th className="py-2 text-right">P&L</th>
                <th className="py-2 text-right">%</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_POSITIONS.map(position => (
                <tr key={position.symbol} className="border-b border-white/10 hover:bg-cyan-300/5">
                  <td className="py-2 font-bold text-blue-300">{position.symbol}</td>
                  <td className="py-2">
                    <Badge type={position.market === 'Crypto' ? 'purple' : position.market === 'Forex' ? 'gold' : 'neutral'}>
                      {position.market}
                    </Badge>
                  </td>
                  <td className="py-2"><Badge type={position.side === 'LONG' ? 'buy' : 'sell'}>{position.side}</Badge></td>
                  <td className="py-2 text-right font-mono text-xs">{position.qty}</td>
                  <td className={`py-2 text-right font-mono font-bold ${position.pnl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {position.pnl >= 0 ? '+' : ''}${position.pnl.toLocaleString()}
                  </td>
                  <td className={`py-2 text-right font-mono text-xs ${position.pnl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {position.pnlPct >= 0 ? '+' : ''}{position.pnlPct}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
