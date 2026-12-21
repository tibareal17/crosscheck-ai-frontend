import type { Verdict, VerificationResult } from '../verification'

export type Outcome = Verdict | 'mixed'
export type SortKey = 'question' | 'createdAt' | 'models' | 'agreementScore' | 'outcome'

export interface Sort {
  key: SortKey
  direction: 'ascending' | 'descending'
}

export const defaultSort: Sort = { key: 'createdAt', direction: 'descending' }

export const labels: Record<Outcome, string> = {
  verified: 'All verified',
  mixed: 'Mixed',
  refuted: 'All refuted',
  uncertain: 'Uncertain',
}

export function getOutcome(record: VerificationResult): Outcome {
  const first = record.responses[0]?.verdict ?? 'uncertain'
  return record.responses.every(response => response.verdict === first) ? first : 'mixed'
}

function sortValue(record: VerificationResult, key: SortKey) {
  if (key === 'models') return record.responses.length
  if (key === 'outcome') return labels[getOutcome(record)]
  return record[key]
}

export function selectRecords(
  records: readonly VerificationResult[],
  query: string,
  outcome: Outcome | 'all',
  modelCount: string,
  sort: Sort,
): VerificationResult[] {
  const search = query.trim().toLowerCase()
  const filtered = records.filter(record =>
    (outcome === 'all' || getOutcome(record) === outcome) &&
    (modelCount === 'all' || record.responses.length === Number(modelCount)) &&
    (record.question.toLowerCase().includes(search) || record.id.toLowerCase().includes(search))
  )

  // filter() returns a new array, so sort() never mutates the Redux store.
  return filtered.sort((a, b) => {
    const left = sortValue(a, sort.key)
    const right = sortValue(b, sort.key)
    const order = typeof left === 'number' && typeof right === 'number'
      ? left - right
      : String(left).localeCompare(String(right))
    return sort.direction === 'ascending' ? order : -order
  })
}
