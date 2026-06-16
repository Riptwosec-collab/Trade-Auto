import type { Market } from './types'

export function formatPrice(value: number | null, market: Market) {
  if (value == null || Number.isNaN(value)) return '--'
  if (market === 'forex') return value.toFixed(value > 20 ? 2 : 4)
  return `$${value.toLocaleString(undefined, { maximumFractionDigits: value >= 100 ? 2 : 4 })}`
}

export function formatPct(value: number | null) {
  if (value == null || Number.isNaN(value)) return '--'
  return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`
}

export function parseFiniteNumber(value: string) {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : null
}

