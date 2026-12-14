import { delay } from 'msw'
import { http, HttpResponse } from 'msw/http'

import type {
  LlmModel,
  VerificationRequest,
  VerificationResult,
} from '../../features/verification/types/verification'

import { readHistory, writeHistory } from '../services/historyStorage'
import { verificationScenarios } from '../data/verificationScenarios'

import {
  calculateAgreementScore,
  determineVerdict,
} from '../services/verificationService'

function isLlmModel(value: unknown): value is LlmModel {
  return value === 'gpt' || value === 'claude' || value === 'gemini'
}

function isVerificationRequest(
  value: unknown
): value is VerificationRequest {
  return (
    typeof value === 'object' &&
    value !== null &&
    'question' in value &&
    typeof value.question === 'string' &&
    value.question.trim().length > 0 &&
    'models' in value &&
    Array.isArray(value.models) &&
    value.models.length >= 2 &&
    value.models.every(isLlmModel) &&
    new Set(value.models).size === value.models.length
  )
}

function storageError() {
  return HttpResponse.json(
    { message: 'Cannot access demo history. Check your browser storage settings.' },
    { status: 503 }
  )
}

export const verificationHandlers = [
  http.get('/api/verifications', () => {
    try {
      return HttpResponse.json(readHistory())
    } catch {
      return storageError()
    }
  }),

  http.delete('/api/verifications/:id', ({ params }) => {
    try {
      const records = readHistory()
      const kept = records.filter(item => item.id !== params.id)
      if (kept.length === records.length) {
        return HttpResponse.json({ message: 'Check not found.' }, { status: 404 })
      }
      writeHistory(kept)
      return new HttpResponse(null, { status: 204 })
    } catch {
      return storageError()
    }
  }),

  http.post('/api/verifications', async ({ request }) => {
    // Make the pending state visible during the live demo.
    await delay(550)
    const body: unknown = await request.json().catch(() => null)

    if (!isVerificationRequest(body)) {
      return HttpResponse.json(
        { message: 'A question and at least two distinct models are required.' },
        { status: 400 }
      )
    }

    const scenario = verificationScenarios.find(
      item => item.question.toLowerCase() === body.question.trim().toLowerCase()
    )

    if (!scenario) {
      return HttpResponse.json(
        { message: 'No demo scenario found for this question.' },
        { status: 404 }
      )
    }

    const responses = body.models.map(model => {
      const answer = scenario.answers[model]

      return {
        model,
        answer,
        verdict: determineVerdict(answer, scenario.evidence),
      }
    })

    const result: VerificationResult = {
      id: crypto.randomUUID(),
      question: scenario.question,
      createdAt: new Date().toISOString(),
      responses,
      agreementScore: calculateAgreementScore(
        responses.map(response => response.answer)
      ),
      evidence: scenario.evidence,
    }

    try {
      writeHistory([result, ...readHistory()])
      return HttpResponse.json(result, { status: 201 })
    } catch {
      return storageError()
    }
  }),
]
