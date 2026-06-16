'use client'

import type { ApiStatus, Lang, Market, OrderSide, OrderType, QuoteState } from './types'
import { findSymbol, searchSymbols, SYMBOLS_BY_MARKET } from './data'
import { formatPct, formatPrice } from './format'
import { ApiNotice, Badge, PanelTitle } from './ui'

export function TradePanel({
  lang,
  market,
  symbol,
  side,
  qty,
  price,
  sl,
  tp,
  orderType,
  quote,
  orderStatus,
  orderError,
  validationErrors,
  onMarketChange,
  onSymbolChange,
  onSideChange,
  onQtyChange,
  onPriceChange,
  onSlChange,
  onTpChange,
  onOrderTypeChange,
  onPlaceOrder,
  onRefreshQuote,
}: {
  lang: Lang
  market: Market
  symbol: string
  side: OrderSide
  qty: string
  price: string
  sl: string
  tp: string
  orderType: OrderType
  quote: QuoteState
  orderStatus: ApiStatus
  orderError: string | null
  validationErrors: string[]
  onMarketChange: (market: Market) => void
  onSymbolChange: (symbol: string) => void
  onSideChange: (side: OrderSide) => void
  onQtyChange: (value: string) => void
  onPriceChange: (value: string) => void
  onSlChange: (value: string) => void
  onTpChange: (value: string) => void
  onOrderTypeChange: (value: OrderType) => void
  onPlaceOrder: (side: OrderSide) => void
  onRefreshQuote: () => void
}) {
  const text = (th: string, en: string) => (lang === 'th' ? th : en)
  const selected = findSymbol(symbol, market) || SYMBOLS_BY_MARKET[market][0]
  const suggestions = searchSymbols(symbol, market)
  const displayedPrice = quote.price ?? selected.fallbackPrice
  const displayedChange = quote.changePct ?? selected.fallbackChangePct

  return (
    <div className="space-y-4">
      <div className="apex-panel scanner-line flex items-center gap-3 flex-wrap rounded-lg p-4">
        <div className="flex gap-2">
          {(['crypto', 'stock', 'forex'] as const).map(item => (
            <button
              key={item}
              onClick={() => onMarketChange(item)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-all ${
                market === item
                  ? 'apex-primary border-transparent text-white'
                  : 'apex-chip text-[#8EA3BF] hover:border-cyan-300/30 hover:text-white'
              }`}
            >
              {item === 'crypto' ? 'Crypto' : item === 'stock' ? text('หุ้น', 'Stocks') : 'Forex'}
            </button>
          ))}
        </div>

        <div className="relative">
          <input
            value={symbol}
            onChange={event => onSymbolChange(event.target.value.toUpperCase())}
            list="trade-symbols"
            className="apex-input px-3 py-1.5 rounded-lg text-xs font-mono w-40"
            placeholder={text('ค้นหา symbol', 'Search symbol')}
          />
          <datalist id="trade-symbols">
            {suggestions.map(item => (
              <option key={item.symbol} value={item.symbol}>{item.label}</option>
            ))}
          </datalist>
        </div>

        <button
          onClick={onRefreshQuote}
          className="apex-chip px-3 py-1.5 rounded-lg text-xs font-bold text-[#8EA3BF] hover:text-white hover:border-cyan-300/30"
        >
          {text('อัปเดตราคา', 'Refresh')}
        </button>

        <div className="text-xl font-black font-mono text-emerald-300">{formatPrice(displayedPrice, market)}</div>
        <Badge type={displayedChange >= 0 ? 'buy' : 'sell'}>{formatPct(displayedChange)}</Badge>
        <Badge type={quote.source === 'backend' ? 'buy' : 'neutral'}>{quote.source === 'backend' ? 'LIVE API' : 'DEMO'}</Badge>
      </div>

      <ApiNotice
        status={quote.status === 'loading' ? 'loading' : quote.status === 'error' ? 'error' : 'idle'}
        message={quote.status === 'loading'
          ? text('กำลังดึงราคาจาก backend...', 'Loading quote from backend...')
          : quote.error || text('ดึงราคาไม่ได้ ใช้ราคา demo ชั่วคราว', 'Unable to load quote. Showing demo price.')}
        onRetry={onRefreshQuote}
      />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="apex-card lg:col-span-2 rounded-lg p-4">
          <div className="flex gap-2 mb-3">
            {['1m', '5m', '15m', '1h', '4h', '1D'].map(tf => (
              <button key={tf} className={`text-xs px-2 py-0.5 rounded-md font-mono transition-all ${tf === '1h' ? 'apex-primary text-white' : 'text-[#8EA3BF] hover:bg-white/7 hover:text-white'}`}>
                {tf}
              </button>
            ))}
          </div>
          <div className="scanner-line rounded-lg h-56 flex items-center justify-center border border-cyan-300/15 bg-black/28 relative overflow-hidden">
            <svg viewBox="0 0 400 180" className="w-full h-full" preserveAspectRatio="none">
              <defs>
                <linearGradient id="chart-gradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3D7BFF" stopOpacity=".4" />
                  <stop offset="100%" stopColor="#3D7BFF" stopOpacity="0" />
                </linearGradient>
              </defs>
              <polyline points="0,160 50,140 100,130 150,110 180,120 220,90 260,75 300,60 350,45 400,30" fill="none" stroke="#3D7BFF" strokeWidth="2" />
              <polygon points="0,160 50,140 100,130 150,110 180,120 220,90 260,75 300,60 350,45 400,30 400,180 0,180" fill="url(#chart-gradient)" />
              <line x1="0" y1="50" x2="400" y2="50" stroke="rgba(255,69,96,.5)" strokeWidth="1" strokeDasharray="4" />
              <line x1="0" y1="140" x2="400" y2="140" stroke="rgba(0,230,118,.5)" strokeWidth="1" strokeDasharray="4" />
              <text x="4" y="46" fill="#FF4560" fontSize="9">Resistance</text>
              <text x="4" y="136" fill="#00E676" fontSize="9">Support</text>
            </svg>
          </div>
          <div className="grid grid-cols-4 gap-2 mt-3">
            {[{ l: 'RSI', v: '58.3', c: 'text-yellow-400' }, { l: 'MACD', v: '+0.82', c: 'text-green-400' }, { l: 'VWAP', v: formatPrice(displayedPrice, market), c: '' }, { l: 'ATR', v: market === 'forex' ? '0.0042' : '$3.42', c: 'text-cyan-400' }].map(indicator => (
              <div key={indicator.l} className="apex-chip rounded-lg p-2 text-center">
                <div className="text-xs text-[#8EA3BF]">{indicator.l}</div>
                <div className={`text-sm font-bold font-mono ${indicator.c || 'text-[#E8F0FF]'}`}>{indicator.v}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="apex-card rounded-lg p-4">
          <PanelTitle>{text('ส่งคำสั่ง', 'Order Entry')}</PanelTitle>
          <div className="space-y-3">
            <div className="apex-chip flex gap-1 rounded-lg p-1">
              {(['buy', 'sell'] as const).map(item => (
                <button
                  key={item}
                  onClick={() => onSideChange(item)}
                  className={`flex-1 py-1.5 rounded-md text-xs font-bold transition-all ${
                    side === item
                      ? item === 'buy' ? 'apex-success text-black' : 'apex-danger text-white'
                      : 'text-[#8EA3BF]'
                  }`}
                >
                  {item.toUpperCase()}
                </button>
              ))}
            </div>
            <div>
              <label className="text-xs text-[#8EA3BF] uppercase tracking-wider font-semibold">{text('ประเภทคำสั่ง', 'Order Type')}</label>
              <select value={orderType} onChange={event => onOrderTypeChange(event.target.value as OrderType)} className="apex-input w-full mt-1 px-3 py-2 rounded-lg text-sm font-mono">
                <option value="market">MARKET</option>
                <option value="limit">LIMIT</option>
              </select>
            </div>
            {[
              { label: text('จำนวน', 'Quantity'), value: qty, setter: onQtyChange },
              { label: text('ราคาอ้างอิง', 'Reference Price'), value: price, setter: onPriceChange },
              { label: 'Stop Loss', value: sl, setter: onSlChange },
              { label: 'Take Profit', value: tp, setter: onTpChange },
            ].map(field => (
              <div key={field.label}>
                <label className="text-xs text-[#8EA3BF] uppercase tracking-wider font-semibold">{field.label}</label>
                <input
                  value={field.value}
                  onChange={event => field.setter(event.target.value)}
                  type="number"
                  step="any"
                  className="apex-input w-full mt-1 px-3 py-2 rounded-lg text-sm font-mono"
                />
              </div>
            ))}

            {validationErrors.length > 0 && (
              <div className="rounded-lg border border-rose-300/25 bg-rose-500/10 p-3 text-xs text-rose-200 space-y-1">
                {validationErrors.map(error => <div key={error}>{error}</div>)}
              </div>
            )}

            <ApiNotice
              status={orderStatus === 'loading' ? 'loading' : orderStatus === 'error' ? 'error' : 'idle'}
              message={orderStatus === 'loading'
                ? text('กำลังส่งคำสั่ง...', 'Placing order...')
                : orderError || text('ส่งคำสั่งไม่สำเร็จ', 'Order failed')}
            />

            <button
              onClick={() => onPlaceOrder(side)}
              disabled={orderStatus === 'loading'}
              className={`w-full py-2.5 rounded-lg text-sm font-bold transition-all shadow-lg active:scale-95 disabled:opacity-50 ${
                side === 'buy'
                  ? 'apex-success text-black'
                  : 'apex-danger text-white'
              }`}
            >
              {orderStatus === 'loading' ? text('กำลังส่ง...', 'Sending...') : `${side.toUpperCase()} ${selected.label}`}
            </button>
          </div>
        </div>

        <div className="apex-card rounded-lg p-4">
          <PanelTitle>{text('รายการจับคู่', 'Watchlist')}</PanelTitle>
          <div className="space-y-2">
            {SYMBOLS_BY_MARKET[market].map(item => (
              <button
                key={item.symbol}
                onClick={() => onSymbolChange(item.symbol)}
                className={`w-full flex items-center justify-between rounded-lg border px-3 py-2 text-sm ${
                  item.symbol === selected.symbol
                    ? 'border-cyan-300/40 bg-cyan-300/10 text-white'
                    : 'border-white/10 bg-white/5 text-[#8EA3BF] hover:text-white hover:border-cyan-300/25'
                }`}
              >
                <span className="font-bold">{item.label}</span>
                <span className={item.fallbackChangePct >= 0 ? 'text-green-400' : 'text-red-400'}>{formatPct(item.fallbackChangePct)}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
