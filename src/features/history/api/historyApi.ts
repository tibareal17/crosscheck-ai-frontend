import { apiFetch } from '../../../shared/apiFetch'
import type { VerificationResult } from '../../verification'

const endpoint = '/api/verifications'

export async function getHistory(): Promise<VerificationResult[]> {
  const response = await apiFetch(endpoint)
  if (!response.ok) throw new Error('Could not load history. Check browser storage and retry.')
  return response.json()
}

export async function deleteRecord(id: string) {
  const response = await apiFetch(endpoint + '/' + encodeURIComponent(id), { method: 'DELETE' })
  if (!response.ok && response.status !== 404) {
    throw new Error('Could not delete this check. Please try again.')
  }
  return id
}
