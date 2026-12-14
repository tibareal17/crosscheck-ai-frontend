import type { VerificationResult, Verdict } from '../verification'

export function summarize(records: VerificationResult[]) {
  const counts: Record<Verdict, number> = { verified: 0, refuted: 0, uncertain: 0 }
  let agreement = 0
  let consensusErrors = 0
  let responses = 0

  for (const record of records) {
    agreement += record.agreementScore
    for (const response of record.responses) {
      counts[response.verdict]++
      responses++
    }
    if (record.agreementScore === 100 && record.responses.every(r => r.verdict === 'refuted')) {
      consensusErrors++
    }
  }

  return {
    counts,
    responses,
    consensusErrors,
    average: records.length ? Number((agreement / records.length).toFixed(2)) : null,
  }
}
