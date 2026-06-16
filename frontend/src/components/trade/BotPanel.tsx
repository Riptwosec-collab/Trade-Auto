'use client'

import type { AiMessage, Lang } from './types'
import { AI_DB, findSymbol, searchSymbols } from './data'
import { Badge, PanelTitle } from './ui'

export function BotPanel({
  lang,
  botActive,
  botMode,
  aiInput,
  aiMessages,
  onBotActiveChange,
  onBotModeChange,
  onAiInputChange,
  onRunAI,
}: {
  lang: Lang
  botActive: boolean
  botMode: 'conservative' | 'balanced' | 'aggressive'
  aiInput: string
  aiMessages: AiMessage[]
  onBotActiveChange: (active: boolean) => void
  onBotModeChange: (mode: 'conservative' | 'balanced' | 'aggressive') => void
  onAiInputChange: (value: string) => void
  onRunAI: () => void
}) {
  const text = (th: string, en: string) => (lang === 'th' ? th : en)
  const suggestions = searchSymbols(aiInput, undefined, 8)

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="apex-card rounded-lg p-4">
          <PanelTitle>{text('บอทเทรดอัตโนมัติ', 'Automated Trading Bot')}</PanelTitle>
          <div className="apex-chip flex gap-1 rounded-lg p-1 mb-4">
            {(['conservative', 'balanced', 'aggressive'] as const).map(mode => (
              <button
                key={mode}
                onClick={() => onBotModeChange(mode)}
                className={`flex-1 py-1.5 rounded-md text-xs font-bold transition-all ${botMode === mode ? 'apex-primary text-white' : 'text-[#8EA3BF]'}`}
              >
                {mode === 'conservative' ? text('อนุรักษ์', 'Conservative') : mode === 'balanced' ? text('สมดุล', 'Balanced') : text('เชิงรุก', 'Aggressive')}
              </button>
            ))}
          </div>
          <div className="apex-panel rounded-lg p-3 mb-4">
            <div className="text-xs text-cyan-400 font-bold uppercase tracking-widest mb-2">{text('กฎการเข้าเทรด', 'Entry Rules')}</div>
            {(botMode === 'conservative'
              ? ['EMA20 > EMA50 > EMA200', 'RSI: 45-65', 'Volume > Avg Volume', 'MACD Bullish Cross']
              : botMode === 'balanced'
                ? ['EMA Trend Aligned', 'Volume Confirmation', 'Price Action Break']
                : ['Momentum Breakout', 'Relative Volume > 3x', 'ATR Expansion']
            ).map(rule => (
              <div key={rule} className="flex items-center gap-2 py-1.5 border-b border-white/10 last:border-0 text-sm">
                <span className="text-green-400 text-base">✓</span>{rule}
              </div>
            ))}
            <div className="mt-2 pt-2 border-t border-white/10 flex justify-between text-xs">
              <span className="text-[#8EA3BF]">{text('ความเสี่ยงต่อเทรด', 'Risk/trade')}</span>
              <span className="font-mono text-yellow-400">{botMode === 'conservative' ? '0.5%' : botMode === 'balanced' ? '1.0%' : '2.0%'}</span>
            </div>
          </div>
          <div className="flex gap-2 mb-3">
            <button onClick={() => onBotActiveChange(true)} className="apex-success flex-1 py-2 rounded-lg text-sm font-bold text-black hover:opacity-90 transition-all">
              {text('เริ่มบอท', 'Start Bot')}
            </button>
            <button onClick={() => onBotActiveChange(false)} className="apex-chip flex-1 py-2 rounded-lg text-sm font-bold text-[#8EA3BF] hover:text-white transition-all">
              {text('หยุด', 'Stop')}
            </button>
          </div>
          {botActive && (
            <div className="bg-green-500/5 border border-green-500/20 rounded-lg p-3 text-xs text-green-400 font-semibold">
              {text('บอทกำลังทำงาน สแกนตลาด 24/7 และรอสัญญาณเข้า', 'Bot running - scanning markets 24/7, waiting for entry signal...')}
            </div>
          )}
        </div>

        <div className="apex-card rounded-lg p-4">
          <PanelTitle>APEX AI {text('วิเคราะห์', 'Analysis')}</PanelTitle>
          <div className="h-52 overflow-y-auto mb-3 space-y-2 pr-1">
            {aiMessages.map((message, index) => (
              <div key={`${message.role}-${index}`} className={`p-3 rounded-lg text-xs whitespace-pre-line leading-relaxed ${message.role === 'bot' ? 'apex-panel mr-8' : 'bg-cyan-300/10 border border-cyan-300/20 ml-8 text-right'}`}>
                <div className={`text-xs font-bold uppercase tracking-widest mb-1 opacity-60 ${message.role === 'bot' ? 'text-cyan-400' : 'text-blue-400'}`}>
                  {message.role === 'bot' ? 'APEX AI' : 'YOU'}
                </div>
                {message.text}
              </div>
            ))}
          </div>
          <div className="flex gap-2 mb-2">
            <input
              value={aiInput}
              onChange={event => onAiInputChange(event.target.value)}
              onKeyDown={event => {
                if (event.key === 'Enter') onRunAI()
              }}
              list="ai-symbols"
              placeholder={text('พิมพ์ NVDA, BTC, EUR/USD...', 'Type NVDA, BTC, EUR/USD...')}
              className="apex-input flex-1 px-3 py-2 rounded-lg text-xs font-mono"
            />
            <datalist id="ai-symbols">
              {suggestions.map(item => <option key={item.symbol} value={item.label}>{item.symbol}</option>)}
            </datalist>
            <button onClick={onRunAI} className="px-3 py-2 bg-blue-600 rounded-lg text-white hover:bg-blue-500 transition-all text-xs font-bold">→</button>
          </div>
          <div className="flex gap-1 flex-wrap">
            {['NVDA', 'AAPL', 'TSLA', 'MSFT', 'BTC', 'ETH', 'EUR/USD', 'GBP/USD', 'USD/JPY'].map(symbol => {
              const known = findSymbol(symbol)
              return (
                <button
                  key={symbol}
                  onClick={() => onAiInputChange(symbol)}
                  className="apex-chip text-xs px-2 py-1 rounded text-[#8EA3BF] hover:text-cyan-300 hover:border-cyan-300/30 transition-all font-mono"
                >
                  {known?.label || symbol}
                </button>
              )
            })}
          </div>
          <div className="mt-3 flex flex-wrap gap-1">
            {Object.keys(AI_DB).slice(0, 8).map(symbol => <Badge key={symbol} type="neutral">{symbol}</Badge>)}
          </div>
        </div>
      </div>
    </div>
  )
}
