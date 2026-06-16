'use client'

import type { ApiStatus, FundingStatus, Lang } from './types'
import { Badge, ApiNotice, PanelTitle } from './ui'

const BROKER_LINKS = {
  binance: {
    fundingUrl: 'https://testnet.binance.vision/',
    apiKeysUrl: 'https://testnet.binance.vision/key/generate',
  },
  alpaca: {
    fundingUrl: 'https://app.alpaca.markets/brokerage/funding',
    apiKeysUrl: 'https://app.alpaca.markets/profile/api-keys',
  },
  ibkr: {
    fundingUrl: 'https://www.interactivebrokers.com/en/index.php?f=1544&p=cash1',
    apiKeysUrl: 'https://www.interactivebrokers.com/en/trading/ib-api.php',
  },
}

export function FundingPanel({
  lang,
  fundingStatus,
  fundingApiStatus,
  fundingError,
  onRetry,
}: {
  lang: Lang
  fundingStatus: FundingStatus | null
  fundingApiStatus: ApiStatus
  fundingError: string | null
  onRetry: () => void
}) {
  const text = (th: string, en: string) => (lang === 'th' ? th : en)

  return (
    <div className="space-y-4">
      <div className="apex-card rounded-lg p-4 space-y-3">
        <PanelTitle>{text('เติมเงินและเชื่อมบัญชีจริง', 'Funding and live broker setup')}</PanelTitle>
        <p className="text-sm text-[#7A8FA6] leading-relaxed max-w-3xl">
          {text(
            'ต้องฝากเงินเข้าบัญชี Binance, Alpaca หรือ IBKR โดยตรง แอปนี้ไม่รับฝาก ไม่ถือเงิน และไม่ทำธุรกรรมธนาคารแทนคุณ หลังตั้งค่า API keys แล้วจึงส่งคำสั่งเทรดผ่าน backend ได้',
            'Funds must be deposited directly with Binance, Alpaca, or IBKR. This app does not custody money or process bank transfers. After funding and API keys are configured, orders can be routed through the backend.',
          )}
        </p>
        <ApiNotice
          status={fundingApiStatus === 'loading' ? 'loading' : fundingApiStatus === 'error' ? 'error' : 'idle'}
          message={fundingApiStatus === 'loading'
            ? text('กำลังโหลดสถานะบัญชี...', 'Loading broker status...')
            : fundingError || text('เชื่อมต่อ backend ไม่ได้', 'Unable to reach backend')}
          onRetry={onRetry}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {([
          ['binance', 'Binance', 'Crypto spot'],
          ['alpaca', 'Alpaca', 'US stocks'],
          ['ibkr', 'IBKR', 'Multi-asset'],
        ] as const).map(([key, name, caption]) => {
          const broker = fundingStatus?.brokers[key]
          const live = broker?.mode === 'live'
          const links = {
            fundingUrl: broker?.fundingUrl || BROKER_LINKS[key].fundingUrl,
            apiKeysUrl: broker?.apiKeysUrl || BROKER_LINKS[key].apiKeysUrl,
          }
          return (
            <div key={key} className="apex-card scanner-line rounded-lg p-4 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-bold text-lg">{name}</div>
                  <div className="text-xs text-[#7A8FA6]">{caption}</div>
                </div>
                <Badge type={live ? 'sell' : 'neutral'}>{broker?.mode?.toUpperCase() || 'CHECKING'}</Badge>
              </div>
              <div className="text-xs text-[#7A8FA6]">
                {broker?.configured
                  ? text('API keys พร้อมใช้งาน', 'API keys configured')
                  : text('ยังไม่ได้ตั้งค่า API keys', 'API keys not configured')}
              </div>
              {live && (
                <div className="rounded-lg border border-red-500/20 bg-red-500/5 p-3 text-xs text-red-300 leading-relaxed">
                  {fundingStatus?.liveTradingEnabled
                    ? text('Live trading เปิดอยู่ ทุก order ต้องยืนยันก่อนส่งเงินจริง', 'Live trading is enabled. Every live order requires confirmation.')
                    : text('ยังล็อก live trading อยู่ เปิด LIVE_TRADING_ENABLED=true ที่ backend ก่อนส่ง order เงินจริง', 'Live trading is still locked. Set LIVE_TRADING_ENABLED=true on the backend before sending real orders.')}
                </div>
              )}
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={links.fundingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="apex-primary text-center py-2 rounded-lg text-xs font-bold text-white transition-all"
                >
                  {text('เติมเงิน', 'Fund')}
                </a>
                <a
                  href={links.apiKeysUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="apex-chip text-center py-2 rounded-lg text-xs font-bold text-[#8EA3BF] hover:text-white transition-all"
                >
                  API Keys
                </a>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
