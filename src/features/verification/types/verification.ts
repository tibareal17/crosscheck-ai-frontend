export type LlmModel = 'gpt' | 'claude' | 'gemini'

export type Verdict = 'verified' | 'refuted' | 'uncertain'

export interface ModelResponse {
  model: LlmModel
  answer: string
  verdict: Verdict
}

export interface Evidence {
  referenceAnswer: string
  sourceName: string
  sourceUrl: string
}

export interface VerificationRequest {
  question: string
  models: LlmModel[]
}

export interface VerificationResult {
  id: string
  question: string
  createdAt: string
  responses: ModelResponse[]
  agreementScore: number
  evidence: Evidence | null
}