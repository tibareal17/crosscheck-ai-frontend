import type {
  Evidence,
  Verdict,
} from '../../features/verification/types/verification'

function normalizeAnswer(answer: string): string {
  return answer.trim().toLowerCase()
}

export function calculateAgreementScore(answers: string[]): number {
  if (answers.length === 0) {
    return 0
  }

  const frequencies = new Map<string, number>()

  for (const answer of answers) {
    const normalized = normalizeAnswer(answer)

    frequencies.set(
      normalized,
      (frequencies.get(normalized) ?? 0) + 1
    )
  }

  const maxFrequency = Math.max(...frequencies.values())

  return Number(((maxFrequency / answers.length) * 100).toFixed(2))
}

export function determineVerdict(
  answer: string,
  evidence: Evidence | null
): Verdict {
  if (!evidence) {
    return 'uncertain'
  }

  const normalizedAnswer = normalizeAnswer(answer)
  const normalizedReference = normalizeAnswer(evidence.referenceAnswer)

  return normalizedAnswer === normalizedReference
    ? 'verified'
    : 'refuted'
}