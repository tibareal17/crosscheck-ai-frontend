import { apiFetch } from '../../../shared/apiFetch'
import type {
  VerificationRequest,
  VerificationResult,
} from '../types/verification'

export async function createVerification(
  request: VerificationRequest
): Promise<VerificationResult> {
  const response = await apiFetch('/api/verifications', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  })

  if (!response.ok) {
    const error = await response.json()

    throw new Error(error.message || 'Verification failed')
  }

  return response.json()
}