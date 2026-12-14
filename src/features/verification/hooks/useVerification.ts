import {
  useAppDispatch,
  useAppSelector,
} from '../../../app/hooks'

import { runVerification } from '../store/verificationThunks'
import { resetVerification } from '../store/verificationSlice'

import type { VerificationRequest } from '../types/verification'

export function useVerification() {
  const dispatch = useAppDispatch()

  const { request, result, status, error } = useAppSelector(
    state => state.verification
  )

  function verify(data: VerificationRequest) {
    dispatch(runVerification(data))
  }

  function reset() {
    dispatch(resetVerification())
  }

  return {
    request,
    result,
    status,
    error,
    isLoading: status === 'loading',
    verify,
    reset,
  }
}