'use client'

import type { Lang, PageId } from './types'
import { MOCK_TICKERS } from './data'

export function Topbar({
  lang,
  page,
  backendStatus,
  onLangChange,
  onPageChange,
  onRetryBackend,
}: {
  lang: Lang
  page: PageId
  backendStatus: 'checking' | 'online' | 'offline'
  onLangChange: (lang: Lang) => void
  onPageChange: (page: PageId) => void
  onRetryBackend: () => void
}) {
  const text = (th: string, en: string) => (lang === 'th' ? th : en)
  const navItems: { id: PageId; label: string; icon: string }[] = [
    { id: 'dashboard', label: text('หน้าหลัก', 'Dashboard'), icon: '📊' },
    { id: 'trade', label: text('เทรด', 'Trade'), icon: '⚡' },
    { id: 'funding', label: text('เติมเงิน', 'Funding'), icon: '💳' },
    { id: 'portfolio', label: text('พอร์ต', 'Portfolio'), icon: '💼' },
    { id: 'risk', label: text('ความเสี่ยง', 'Risk'), icon: '🛡️' },
    { id: 'bot', label: text('บอท', 'Bot'), icon: '🤖' },
  ]

  return (
    <>
      <div className="border-b border-white/10 bg-black/25 h-8 flex items-center overflow-hidden backdrop-blur">
        <div className="flex gap-7 animate-marquee whitespace-nowrap px-4 text-xs font-mono">
          {[...MOCK_TICKERS, ...MOCK_TICKERS].map((ticker, index) => (
            <span key={`${ticker.symbol}-${index}`} className="flex items-center gap-2">
              <span className="text-[#8EA3BF]">{ticker.symbol}</span>
              <span className="font-semibold text-[#F4F8FF]">{ticker.price}</span>
              <span className={ticker.up ? 'text-emerald-300' : 'text-rose-300'}>{ticker.change}</span>
            </span>
          ))}
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050711]/82 px-4 py-3 backdrop-blur-xl">
        <div className="mx-auto flex max-w-screen-2xl items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex shrink-0 items-center gap-2">
              <div className="grid h-9 w-9 place-items-center rounded-lg border border-cyan-300/30 bg-cyan-300/10 text-sm font-black text-cyan-100 shadow-lg shadow-cyan-500/15">A</div>
              <div className="leading-tight">
                <div className="text-sm font-black tracking-widest text-[#F4F8FF]">APEX TRADE</div>
                <div className="text-[10px] uppercase tracking-[0.28em] text-[#8EA3BF]">Execution Console</div>
              </div>
            </div>

            <nav className="apex-chip ml-2 flex gap-1 overflow-x-auto rounded-lg p-1">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => onPageChange(item.id)}
                  className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-bold transition-all ${
                    page === item.id
                      ? 'apex-primary text-white'
                      : 'text-[#8EA3BF] hover:bg-white/7 hover:text-white'
                  }`}
                >
                  {item.icon} {item.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <button
              onClick={onRetryBackend}
              className={`apex-chip flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-bold ${
                backendStatus === 'online' ? 'text-emerald-300' : backendStatus === 'offline' ? 'text-rose-300' : 'text-amber-200'
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${
                backendStatus === 'online' ? 'bg-emerald-300 shadow-sm shadow-emerald-300' : backendStatus === 'offline' ? 'bg-rose-300' : 'bg-amber-200'
              }`} />
              {backendStatus === 'online' ? 'Backend Online' : backendStatus === 'offline' ? 'Demo Mode' : 'Connecting...'}
            </button>

            <div className="apex-chip flex gap-1 rounded-lg p-1">
              <button onClick={() => onLangChange('th')} className={`rounded-md px-2 py-1 text-xs font-black transition-all ${lang === 'th' ? 'bg-white/14 text-white' : 'text-[#8EA3BF]'}`}>TH</button>
              <button onClick={() => onLangChange('en')} className={`rounded-md px-2 py-1 text-xs font-black transition-all ${lang === 'en' ? 'bg-white/14 text-white' : 'text-[#8EA3BF]'}`}>EN</button>
            </div>

            <div className="grid h-9 w-9 place-items-center rounded-lg border border-violet-300/30 bg-violet-400/12 text-xs font-black text-violet-100">TP</div>
          </div>
        </div>
      </header>
    </>
  )
}

