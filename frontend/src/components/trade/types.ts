export type Lang = 'th' | 'en'
export type PageId = 'dashboard' | 'trade' | 'funding' | 'portfolio' | 'risk' | 'bot'
export type Market = 'crypto' | 'stock' | 'forex'
export type OrderSide = 'buy' | 'sell'
export type OrderType = 'market' | 'limit'
export type ApiStatus = 'idle' | 'loading' | 'success' | 'error'

export interface Ticker {
  symbol: string
  price: string
  change: string
  up: boolean
}

export interface Position {
  symbol: string
  market: string
  side: string
  qty: number
  pnl: number
  pnlPct: number
}

export interface BrokerFunding {
  mode: 'testnet' | 'paper' | 'live'
  configured: boolean
  fundingUrl: string
  apiKeysUrl: string
}

export interface FundingStatus {
  liveTradingEnabled: boolean
  liveOrderConfirmation: string
  brokers: Record<'binance' | 'alpaca' | 'ibkr', BrokerFunding>
}

export interface SymbolInfo {
  symbol: string
  label: string
  market: Market
  aliases: string[]
  fallbackPrice: number
  fallbackChangePct: number
}

export interface QuoteState {
  status: ApiStatus
  price: number | null
  changePct: number | null
  source: 'backend' | 'demo'
  error: string | null
}

export interface AiAnalysis {
  trend: 'Bullish' | 'Bearish'
  bull: number
  bear: number
  rsi: number
  entry: string
  sl: string
  tp: string
  risk: string
}

export interface AiMessage {
  role: 'bot' | 'user'
  text: string
}

