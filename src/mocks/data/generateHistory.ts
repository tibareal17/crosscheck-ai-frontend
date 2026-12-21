import type {
  LlmModel,
  VerificationResult,
} from '../../features/verification/types/verification'

import { verificationScenarios } from './verificationScenarios.ts'
import {
  calculateAgreementScore,
  determineVerdict,
} from '../services/verificationService.ts'

const modelGroups: LlmModel[][] = [
  ['gpt', 'claude', 'gemini'],
  ['gpt', 'claude'],
  ['claude', 'gemini'],
  ['gpt', 'gemini'],
]

const startTime = Date.UTC(2026, 11, 1)
const intervalMs = 5 * 60 * 1000

export function generateHistory(count = 5000): VerificationResult[] {
  return Array.from({ length: count }, (_, index) => {
    const scenario = verificationScenarios[index % verificationScenarios.length]
    const models = modelGroups[index % modelGroups.length]

    const responses = models.map(model => {
      const answer = scenario.answers[model]

      return {
        model,
        answer,
        verdict: determineVerdict(answer, scenario.evidence),
      }
    })

    return {
      id: `seed-${String(index + 1).padStart(5, '0')}`,
      question: scenario.question,
      createdAt: new Date(startTime - index * intervalMs).toISOString(),
      responses,
      agreementScore: calculateAgreementScore(responses.map(r => r.answer)),
      evidence: scenario.evidence,
    }
  })
}