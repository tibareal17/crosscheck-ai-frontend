import type { VerificationResult } from '../../features/verification/types/verification'

const key = 'crosscheck.demo.history.v1'

// Only the mock API knows where demo data is stored.
export function readHistory(): VerificationResult[] {
  const raw = localStorage.getItem(key)
  if (raw === null) return []

  const data = JSON.parse(raw)
  if (!Array.isArray(data) || !data.every(item =>
    item && typeof item.id === 'string' && typeof item.question === 'string' &&
    Number.isFinite(Date.parse(item.createdAt)) && Number.isFinite(item.agreementScore) &&
    Array.isArray(item.responses) && item.responses.length > 0
  )) {
    throw new Error('Invalid demo history')
  }
  return data
}

export function writeHistory(records: VerificationResult[]) {
  localStorage.setItem(key, JSON.stringify(records))
}
