'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { BotPanel } from '@/components/trade/BotPanel'
import { Dashboard } from '@/components/trade/Dashboard'
import { FundingPanel } from '@/components/trade/FundingPanel'
import { PortfolioPanel } from '@/components/trade/PortfolioPanel'
import { RiskPanel } from '@/components/trade/RiskPanel'
import { Topbar } from '@/components/trade/Topbar'
import { TradePanel } from '@/components/trade/TradePanel'
import { API, AI_DB, findSymbol, normalizeSymbol, SYMBOLS_BY_MARKET } from '@/components/trade/data'
import { parseFiniteNumber } from '@/components/trade/format'
import { SectionErrorBoundary } from '@/components/trade/ui'
import type { AiMessage, ApiStatus, FundingStatus, Lang, Market, OrderSide, OrderType, PageId, QuoteState } from '@/components/trade/types'

const QUOTE_TIMEOUT_MS = 5000

async function fetchJson(path: string, options?: RequestInit) {
  const res = await fetch(`${API}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  const json = await res.json()
  if (!res.ok || !json.ok) throw new Error(json.error || 'API error')
  return json.data
}

function quoteFallback(market: Market, symbol: string): QuoteState {
  const info = findSymbol(symbol, market) || SYMBOLS_BY_MARKET[market][0]
  return {
    status: 'success',
    price: info.fallbackPrice,
    changePct: info.fallbackChangePct,
    source: 'demo',
    error: null,
  }
}

export default function Home() {
  const [page, setPage] = useState<PageId>('dashboard')
  const [lang, setLang] = useState<Lang>('th')
  const [market, setMarket] = useState<Market>('crypto')
  const [symbol, setSymbol] = useState('BTCUSDT')
  const [side, setSide] = useState<OrderSide>('buy')
  const [qty, setQty] = useState('0.05')
  const [price, setPrice] = useState('107500')
  const [sl, setSl] = useState('104000')
  const [tp, setTp] = useState('115000')
  const [orderType, setOrderType] = useState<OrderType>('market')
  const [botActive, setBotActive] = useState(false)
  const [botMode, setBotMode] = useState<'conservative' | 'balanced' | 'aggressive'>('conservative')
  const [killActive, setKillActive] = useState(false)
  const [aiInput, setAiInput] = useState('')
  const [aiMessages, setAiMessages] = useState<AiMessage[]>([
    {
      role: 'bot',
      text: 'สวัสดีครับ พิมพ์ชื่อสัญลักษณ์เพื่อวิเคราะห์ เช่น NVDA, BTC, EUR/USD',
    },
  ])
  const [backendStatus, setBackendStatus] = useState<'checking' | 'online' | 'offline'>('checking')
  const [fundingStatus, setFundingStatus] = useState<FundingStatus | null>(null)
  const [fundingApiStatus, setFundingApiStatus] = useState<ApiStatus>('idle')
  const [fundingError, setFundingError] = useState<string | null>(null)
  const [quote, setQuote] = useState<QuoteState>(() => quoteFallback('crypto', 'BTCUSDT'))
  const [orderStatus, setOrderStatus] = useState<ApiStatus>('idle')
  const [orderError, setOrderError] = useState<string | null>(null)
  const [validationErrors, setValidationErrors] = useState<string[]>([])
  const [killStatus, setKillStatus] = useState<ApiStatus>('idle')
  const [killError, setKillError] = useState<string | null>(null)

  const text = useCallback((th: string, en: string) => (lang === 'th' ? th : en), [lang])

  const checkBackend = useCallback(async () => {
    setBackendStatus('checking')
    try {
      await fetch(`${API}/health`, { signal: AbortSignal.timeout(3000) })
      setBackendStatus('online')
    } catch {
      setBackendStatus('offline')
    }
  }, [])

  const loadFundingStatus = useCallback(async () => {
    setFundingApiStatus('loading')
    setFundingError(null)
    try {
      const data = await fetchJson('/api/funding/status', { signal: AbortSignal.timeout(3000) })
      setFundingStatus(data)
      setFundingApiStatus('success')
    } catch (error) {
      setFundingStatus(null)
      setFundingError(error instanceof Error ? error.message : text('เชื่อมต่อ backend ไม่ได้', 'Unable to reach backend'))
      setFundingApiStatus('error')
    }
  }, [text])

  const loadQuote = useCallback(async () => {
    const info = findSymbol(symbol, market) || SYMBOLS_BY_MARKET[market][0]
    setQuote(prev => ({ ...prev, status: 'loading', error: null }))

    if (market === 'forex') {
      setQuote({
        status: 'success',
        price: info.fallbackPrice,
        changePct: info.fallbackChangePct,
        source: 'demo',
        error: null,
      })
      setPrice(String(info.fallbackPrice))
      return
    }

    try {
      const data = market === 'crypto'
        ? await fetchJson(`/api/binance/ticker/${info.symbol}`, { signal: AbortSignal.timeout(QUOTE_TIMEOUT_MS) })
        : await fetchJson(`/api/alpaca/quote/${info.symbol}`, { signal: AbortSignal.timeout(QUOTE_TIMEOUT_MS) })

      const apiPrice = market === 'crypto'
        ? Number(data.price)
        : Number(data.askPrice && data.bidPrice ? (data.askPrice + data.bidPrice) / 2 : data.askPrice || data.bidPrice)

      if (!Number.isFinite(apiPrice)) throw new Error(text('รูปแบบราคาจาก API ไม่ถูกต้อง', 'Invalid quote payload from API'))

      setQuote({
        status: 'success',
        price: apiPrice,
        changePct: info.fallbackChangePct,
        source: 'backend',
        error: null,
      })
      setPrice(String(apiPrice))
    } catch (error) {
      setQuote({
        status: 'error',
        price: info.fallbackPrice,
        changePct: info.fallbackChangePct,
        source: 'demo',
        error: error instanceof Error ? error.message : text('ดึงราคาไม่ได้', 'Unable to load quote'),
      })
      setPrice(String(info.fallbackPrice))
    }
  }, [lang, market, symbol, text])

  useEffect(() => {
    checkBackend()
    loadFundingStatus()
  }, [checkBackend, loadFundingStatus])

  useEffect(() => {
    loadQuote()
  }, [loadQuote])

  function handleMarketChange(nextMarket: Market) {
    const nextSymbol = SYMBOLS_BY_MARKET[nextMarket][0]
    setMarket(nextMarket)
    setSymbol(nextSymbol.symbol)
    setPrice(String(nextSymbol.fallbackPrice))
    setSl(String(nextMarket === 'forex' ? nextSymbol.fallbackPrice * 0.997 : nextSymbol.fallbackPrice * 0.97))
    setTp(String(nextMarket === 'forex' ? nextSymbol.fallbackPrice * 1.003 : nextSymbol.fallbackPrice * 1.07))
    setValidationErrors([])
  }

  function handleSymbolChange(value: string) {
    const info = findSymbol(value, market) || findSymbol(value)
    const nextValue = info?.symbol || value
    if (info && info.market !== market) {
      setMarket(info.market)
      setPrice(String(info.fallbackPrice))
      setSl(String(info.market === 'forex' ? info.fallbackPrice * 0.997 : info.fallbackPrice * 0.97))
      setTp(String(info.market === 'forex' ? info.fallbackPrice * 1.003 : info.fallbackPrice * 1.07))
    }
    setSymbol(nextValue)
    setValidationErrors([])
  }

  const validateOrder = useCallback((orderSide: OrderSide) => {
    const errors: string[] = []
    const qtyNum = parseFiniteNumber(qty)
    const priceNum = parseFiniteNumber(price)
    const slNum = parseFiniteNumber(sl)
    const tpNum = parseFiniteNumber(tp)
    const selectedSymbol = findSymbol(symbol, market)

    if (!selectedSymbol) errors.push(text('กรุณาเลือก symbol ที่รองรับ', 'Select a supported symbol'))
    if (qtyNum == null || qtyNum <= 0) errors.push(text('จำนวนต้องมากกว่า 0', 'Quantity must be greater than 0'))
    if (priceNum == null || priceNum <= 0) errors.push(text('ราคาอ้างอิงต้องมากกว่า 0', 'Reference price must be greater than 0'))
    if (orderType === 'limit' && (priceNum == null || priceNum <= 0)) errors.push(text('Limit order ต้องมีราคา limit', 'Limit order requires a valid limit price'))
    if (slNum == null || slNum <= 0) errors.push(text('Stop Loss ต้องมากกว่า 0', 'Stop Loss must be greater than 0'))
    if (tpNum == null || tpNum <= 0) errors.push(text('Take Profit ต้องมากกว่า 0', 'Take Profit must be greater than 0'))

    if (priceNum != null && slNum != null && tpNum != null) {
      if (orderSide === 'buy' && !(slNum < priceNum && tpNum > priceNum)) {
        errors.push(text('ฝั่ง BUY ต้องตั้ง SL ต่ำกว่าราคา และ TP สูงกว่าราคา', 'BUY requires SL below price and TP above price'))
      }
      if (orderSide === 'sell' && !(slNum > priceNum && tpNum < priceNum)) {
        errors.push(text('ฝั่ง SELL ต้องตั้ง SL สูงกว่าราคา และ TP ต่ำกว่าราคา', 'SELL requires SL above price and TP below price'))
      }
    }

    return errors
  }, [market, orderType, price, qty, sl, symbol, text, tp])

  async function placeOrder(orderSide: OrderSide) {
    const errors = validateOrder(orderSide)
    setValidationErrors(errors)
    if (errors.length > 0) return

    const selectedSymbol = findSymbol(symbol, market)
    if (!selectedSymbol) return

    const broker = market === 'crypto' ? 'binance' : 'alpaca'
    const brokerStatus = fundingStatus?.brokers[broker]
    let liveConfirm: string | undefined

    if (brokerStatus?.mode === 'live') {
      if (!fundingStatus?.liveTradingEnabled) {
        setOrderError(text('ยังไม่ได้เปิด LIVE_TRADING_ENABLED=true ที่ backend', 'LIVE_TRADING_ENABLED=true is not set on the backend'))
        setOrderStatus('error')
        return
      }

      liveConfirm = prompt(text(
        `คำสั่งนี้จะส่งเงินจริงกับ ${broker.toUpperCase()} พิมพ์ ${fundingStatus.liveOrderConfirmation} เพื่อยืนยัน`,
        `This sends a real-money order to ${broker.toUpperCase()}. Type ${fundingStatus.liveOrderConfirmation} to confirm`,
      )) || undefined
      if (liveConfirm !== fundingStatus.liveOrderConfirmation) return
    }

    const body = market === 'crypto'
      ? {
          symbol: selectedSymbol.symbol,
          side: orderSide.toUpperCase(),
          type: orderType.toUpperCase(),
          quantity: Number(qty),
          price: Number(price),
          liveConfirm,
        }
      : {
          symbol: selectedSymbol.symbol,
          qty: Number(qty),
          side: orderSide,
          type: orderType,
          timeInForce: 'gtc',
          limitPrice: Number(price),
          liveConfirm,
        }

    setOrderStatus('loading')
    setOrderError(null)
    try {
      const data = await fetchJson(`/api/${broker}/order`, {
        method: 'POST',
        body: JSON.stringify(body),
      })
      setOrderStatus('success')
      alert(`Order placed! ID: ${data?.orderId || data?.id || '-'}`)
    } catch (error) {
      setOrderError(error instanceof Error ? error.message : text('ส่งคำสั่งไม่สำเร็จ', 'Order failed'))
      setOrderStatus('error')
    }
  }

  async function toggleKillSwitch() {
    const next = !killActive
    setKillStatus('loading')
    setKillError(null)
    try {
      await fetchJson('/api/risk/kill-switch', {
        method: 'POST',
        body: JSON.stringify({ active: next }),
      })
      setKillActive(next)
      setKillStatus('success')
    } catch (error) {
      setKillError(error instanceof Error ? error.message : text('ส่งคำสั่ง kill switch ไม่สำเร็จ', 'Unable to update kill switch'))
      setKillStatus('error')
    }
  }

  function runAI() {
    const displaySymbol = aiInput.trim().toUpperCase() || 'BTC'
    const resolved = findSymbol(displaySymbol)
    const normalized = normalizeSymbol(resolved?.symbol || displaySymbol)
    const key = normalized.includes('BTC') ? 'BTC'
      : normalized.includes('ETH') ? 'ETH'
      : normalized.includes('SOL') ? 'SOL'
      : normalized.includes('EURUSD') ? 'EURUSD'
      : normalized.includes('GBPUSD') ? 'GBPUSD'
      : normalized.includes('USDJPY') ? 'USDJPY'
      : Object.keys(AI_DB).find(item => normalized.includes(item))

    if (!key || !AI_DB[key]) {
      setAiMessages(prev => [...prev,
        { role: 'user', text: displaySymbol },
        {
          role: 'bot',
          text: text(
            `ไม่พบข้อมูลสำหรับ ${displaySymbol}\nลองค้นหา: NVDA, AAPL, TSLA, MSFT, BTC, ETH, EUR/USD, GBP/USD, USDJPY`,
            `No analysis found for ${displaySymbol}\nTry: NVDA, AAPL, TSLA, MSFT, BTC, ETH, EUR/USD, GBP/USD, USDJPY`,
          ),
        },
      ])
      setAiInput('')
      return
    }

    const analysis = AI_DB[key]
    const isGreen = analysis.trend === 'Bullish'
    setAiMessages(prev => [...prev,
      { role: 'user', text: displaySymbol },
      {
        role: 'bot',
        text:
          `${key} - ${analysis.trend} ${isGreen ? 'Bullish' : 'Bearish'}\n` +
          `Bullish: ${analysis.bull}% | Bearish: ${analysis.bear}%\n` +
          `RSI: ${analysis.rsi}\n` +
          `Entry: ${analysis.entry} | SL: ${analysis.sl} | TP: ${analysis.tp}\n` +
          `Risk: ${analysis.risk}\n` +
          text('ไม่ใช่คำแนะนำการลงทุน', 'Not investment advice'),
      },
    ])
    setAiInput('')
  }

  const currentPanel = useMemo(() => {
    switch (page) {
      case 'trade':
        return (
          <TradePanel
            lang={lang}
            market={market}
            symbol={symbol}
            side={side}
            qty={qty}
            price={price}
            sl={sl}
            tp={tp}
            orderType={orderType}
            quote={quote}
            orderStatus={orderStatus}
            orderError={orderError}
            validationErrors={validationErrors}
            onMarketChange={handleMarketChange}
            onSymbolChange={handleSymbolChange}
            onSideChange={setSide}
            onQtyChange={setQty}
            onPriceChange={setPrice}
            onSlChange={setSl}
            onTpChange={setTp}
            onOrderTypeChange={setOrderType}
            onPlaceOrder={placeOrder}
            onRefreshQuote={loadQuote}
          />
        )
      case 'funding':
        return <FundingPanel lang={lang} fundingStatus={fundingStatus} fundingApiStatus={fundingApiStatus} fundingError={fundingError} onRetry={loadFundingStatus} />
      case 'portfolio':
        return <PortfolioPanel lang={lang} />
      case 'risk':
        return <RiskPanel lang={lang} killActive={killActive} killStatus={killStatus} killError={killError} onToggleKillSwitch={toggleKillSwitch} />
      case 'bot':
        return (
          <BotPanel
            lang={lang}
            botActive={botActive}
            botMode={botMode}
            aiInput={aiInput}
            aiMessages={aiMessages}
            onBotActiveChange={setBotActive}
            onBotModeChange={setBotMode}
            onAiInputChange={setAiInput}
            onRunAI={runAI}
          />
        )
      default:
        return <Dashboard lang={lang} />
    }
  }, [aiInput, aiMessages, botActive, botMode, fundingApiStatus, fundingError, fundingStatus, killActive, killError, killStatus, lang, market, orderError, orderStatus, orderType, page, price, qty, quote, side, sl, symbol, tp, validationErrors, loadFundingStatus, loadQuote])

  return (
    <div className="apex-shell min-h-screen text-[#F4F8FF]">
      <Topbar
        lang={lang}
        page={page}
        backendStatus={backendStatus}
        onLangChange={setLang}
        onPageChange={setPage}
        onRetryBackend={checkBackend}
      />
      <main className="mx-auto max-w-screen-2xl p-4">
        <SectionErrorBoundary title={text('ส่วนนี้โหลดไม่สำเร็จ', 'This section failed to render')}>
          {currentPanel}
        </SectionErrorBoundary>
      </main>
    </div>
  )
}
