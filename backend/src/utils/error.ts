export function getErrorMessage(error: unknown) {
  if (error instanceof Error && error.message) return error.message
  if (typeof error === 'string' && error.trim()) return error
  if (error && typeof error === 'object') {
    const candidate = error as Record<string, unknown>
    for (const key of ['message', 'msg', 'body', 'code']) {
      const value = candidate[key]
      if (typeof value === 'string' && value.trim()) return value
      if (typeof value === 'number') return `${key}: ${value}`
    }
    try {
      return JSON.stringify(error)
    } catch {
      return 'Unknown error object'
    }
  }
  return 'Unknown error'
}

