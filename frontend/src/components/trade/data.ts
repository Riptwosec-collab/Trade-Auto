import type { AiAnalysis, Market, Position, SymbolInfo, Ticker } from './types'

export const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'

export const SYMBOLS: SymbolInfo[] = [
  { symbol: 'BTCUSDT', label: 'BTC/USD', market: 'crypto', aliases: ['BTC', 'BTCUSD', 'BTC/USD', 'XBT'], fallbackPrice: 107842, fallbackChangePct: 2.34 },
  { symbol: 'ETHUSDT', label: 'ETH/USD', market: 'crypto', aliases: ['ETH', 'ETHUSD', 'ETH/USD'], fallbackPrice: 3842, fallbackChangePct: 1.82 },
  { symbol: 'SOLUSDT', label: 'SOL/USD', market: 'crypto', aliases: ['SOL', 'SOLUSD', 'SOL/USD'], fallbackPrice: 182.4, fallbackChangePct: 4.12 },
  { symbol: 'BNBUSDT', label: 'BNB/USD', market: 'crypto', aliases: ['BNB', 'BNBUSD', 'BNB/USD'], fallbackPrice: 696.2, fallbackChangePct: 0.74 },
  { symbol: 'XRPUSDT', label: 'XRP/USD', market: 'crypto', aliases: ['XRP', 'XRPUSD', 'XRP/USD'], fallbackPrice: 2.19, fallbackChangePct: -0.4 },
  { symbol: 'AAPL', label: 'AAPL', market: 'stock', aliases: ['APPLE'], fallbackPrice: 211.8, fallbackChangePct: 0.92 },
  { symbol: 'NVDA', label: 'NVDA', market: 'stock', aliases: ['NVIDIA'], fallbackPrice: 942.3, fallbackChangePct: 3.21 },
  { symbol: 'TSLA', label: 'TSLA', market: 'stock', aliases: ['TESLA'], fallbackPrice: 244.6, fallbackChangePct: -1.42 },
  { symbol: 'MSFT', label: 'MSFT', market: 'stock', aliases: ['MICROSOFT'], fallbackPrice: 448.9, fallbackChangePct: 0.43 },
  { symbol: 'PLTR', label: 'PLTR', market: 'stock', aliases: ['PALANTIR'], fallbackPrice: 123.5, fallbackChangePct: 1.12 },
  { symbol: 'META', label: 'META', market: 'stock', aliases: ['FACEBOOK'], fallbackPrice: 512.4, fallbackChangePct: -2.1 },
  { symbol: 'AMZN', label: 'AMZN', market: 'stock', aliases: ['AMAZON'], fallbackPrice: 184.2, fallbackChangePct: -0.28 },
  { symbol: 'EURUSD', label: 'EUR/USD', market: 'forex', aliases: ['EUR', 'EURUSD', 'EUR/USD'], fallbackPrice: 1.0834, fallbackChangePct: -0.31 },
  { symbol: 'GBPUSD', label: 'GBP/USD', market: 'forex', aliases: ['GBP', 'GBPUSD', 'GBP/USD'], fallbackPrice: 1.2741, fallbackChangePct: -0.18 },
  { symbol: 'USDJPY', label: 'USD/JPY', market: 'forex', aliases: ['JPY', 'USDJPY', 'USD/JPY'], fallbackPrice: 157.22, fallbackChangePct: 0.21 },
  { symbol: 'AUDUSD', label: 'AUD/USD', market: 'forex', aliases: ['AUD', 'AUDUSD', 'AUD/USD'], fallbackPrice: 0.6648, fallbackChangePct: 0.14 },
  { symbol: 'USDCHF', label: 'USD/CHF', market: 'forex', aliases: ['CHF', 'USDCHF', 'USD/CHF'], fallbackPrice: 0.8952, fallbackChangePct: -0.11 },
]

export const SYMBOLS_BY_MARKET: Record<Market, SymbolInfo[]> = {
  crypto: SYMBOLS.filter(s => s.market === 'crypto'),
  stock: SYMBOLS.filter(s => s.market === 'stock'),
  forex: SYMBOLS.filter(s => s.market === 'forex'),
}

export const MOCK_TICKERS: Ticker[] = SYMBOLS.filter(s =>
  ['BTCUSDT', 'ETHUSDT', 'NVDA', 'AAPL', 'EURUSD', 'GBPUSD', 'SOLUSDT', 'TSLA'].includes(s.symbol),
).map(s => ({
  symbol: s.label,
  price: s.market === 'forex' ? String(s.fallbackPrice) : `$${s.fallbackPrice.toLocaleString()}`,
  change: `${s.fallbackChangePct >= 0 ? '+' : ''}${s.fallbackChangePct.toFixed(2)}%`,
  up: s.fallbackChangePct >= 0,
}))

export const MOCK_POSITIONS: Position[] = [
  { symbol: 'NVDA', market: 'Stocks', side: 'LONG', qty: 10, pnl: 2340, pnlPct: 2.54 },
  { symbol: 'BTC/USD', market: 'Crypto', side: 'LONG', qty: 0.05, pnl: 1820, pnlPct: 1.72 },
  { symbol: 'EUR/USD', market: 'Forex', side: 'SHORT', qty: 1, pnl: 540, pnlPct: 0.46 },
  { symbol: 'TSLA', market: 'Stocks', side: 'SHORT', qty: 20, pnl: -284, pnlPct: -0.58 },
]

export const AI_DB: Record<string, AiAnalysis> = {
  NVDA: { trend: 'Bullish', bull: 82, bear: 18, rsi: 62, entry: '$935', sl: '$908', tp: '$992', risk: 'Medium' },
  AAPL: { trend: 'Bullish', bull: 64, bear: 36, rsi: 54, entry: '$211', sl: '$205', tp: '$225', risk: 'Medium' },
  TSLA: { trend: 'Bearish', bull: 38, bear: 62, rsi: 44, entry: '$244', sl: '$258', tp: '$226', risk: 'High' },
  MSFT: { trend: 'Bullish', bull: 68, bear: 32, rsi: 57, entry: '$448', sl: '$436', tp: '$472', risk: 'Low-Medium' },
  BTC: { trend: 'Bullish', bull: 76, bear: 24, rsi: 58, entry: '$107,500', sl: '$104,000', tp: '$115,000', risk: 'Medium-High' },
  ETH: { trend: 'Bullish', bull: 71, bear: 29, rsi: 55, entry: '$3,820', sl: '$3,700', tp: '$4,100', risk: 'Medium' },
  SOL: { trend: 'Bullish', bull: 79, bear: 21, rsi: 64, entry: '$180', sl: '$172', tp: '$198', risk: 'High' },
  EURUSD: { trend: 'Bearish', bull: 35, bear: 65, rsi: 42, entry: '1.0840', sl: '1.0875', tp: '1.0780', risk: 'Low' },
  GBPUSD: { trend: 'Bearish', bull: 41, bear: 59, rsi: 46, entry: '1.2740', sl: '1.2810', tp: '1.2620', risk: 'Medium' },
  USDJPY: { trend: 'Bullish', bull: 66, bear: 34, rsi: 61, entry: '157.20', sl: '156.20', tp: '159.10', risk: 'Medium' },
}

export function t(lang: 'th' | 'en', th: string, en: string) {
  return lang === 'th' ? th : en
}

export function normalizeSymbol(value: string) {
  return value.trim().toUpperCase().replace(/[^A-Z0-9]/g, '')
}

export function findSymbol(value: string, market?: Market) {
  const normalized = normalizeSymbol(value)
  if (!normalized) return null
  return SYMBOLS.find(item => {
    if (market && item.market !== market) return false
    const names = [item.symbol, item.label, ...item.aliases].map(normalizeSymbol)
    return names.includes(normalized) || names.some(name => name.includes(normalized))
  }) || null
}

export function searchSymbols(query: string, market?: Market, limit = 6) {
  const normalized = normalizeSymbol(query)
  const source = market ? SYMBOLS_BY_MARKET[market] : SYMBOLS
  if (!normalized) return source.slice(0, limit)
  return source.filter(item => {
    const haystack = [item.symbol, item.label, ...item.aliases].map(normalizeSymbol)
    return haystack.some(value => value.includes(normalized))
  }).slice(0, limit)
}

