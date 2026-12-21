import type { VerificationResult } from '../../features/verification/types/verification'
import { generateHistory } from '../data/generateHistory'

const key = 'crosscheck.demo.history.v1'
const deletedSeedKey = 'crosscheck.demo.deletedSeedIds.v1'

let seedRecords: VerificationResult[] | undefined

function getSeedRecords(): VerificationResult[] {
  seedRecords ??= generateHistory()
  return seedRecords
}

// Only the mock API knows where demo data is stored.
function readUserHistory(): VerificationResult[] {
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

function writeUserHistory(records: VerificationResult[]) {
  localStorage.setItem(key, JSON.stringify(records))
}

function readDeletedSeedIds(): Set<string> {
  const raw = localStorage.getItem(deletedSeedKey)
  if (raw === null) return new Set()

  const ids: unknown = JSON.parse(raw)
  if (!Array.isArray(ids) || !ids.every(id => typeof id === 'string')) {
    throw new Error('Invalid deleted seed IDs')
  }
  return new Set(ids)
}

export function readHistory(): VerificationResult[] {
  const deleted = readDeletedSeedIds()
  const visibleSeeds = getSeedRecords().filter(record => !deleted.has(record.id))

  return [...readUserHistory(), ...visibleSeeds].sort(
    (a, b) => b.createdAt.localeCompare(a.createdAt)
  )
}

export function addHistoryRecord(record: VerificationResult) {
  writeUserHistory([record, ...readUserHistory()])
}

export function deleteHistoryRecord(id: string): boolean {
  if (id.startsWith('seed-')) {
    const deleted = readDeletedSeedIds()
    if (deleted.has(id) || !getSeedRecords().some(record => record.id === id)) {
      return false
    }

    deleted.add(id)
    localStorage.setItem(deletedSeedKey, JSON.stringify([...deleted]))
    return true
  }

  const records = readUserHistory()
  const kept = records.filter(record => record.id !== id)
  if (kept.length === records.length) return false

  writeUserHistory(kept)
  return true
}
