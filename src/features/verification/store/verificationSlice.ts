import { createSlice } from '@reduxjs/toolkit'

import type { VerificationResult } from '../types/verification'

interface VerificationState {
  result: VerificationResult | null
  status: 'idle' | 'loading' | 'success' | 'error'
  error: string | null
}

const initialState: VerificationState = {
  result: null,
  status: 'idle',
  error: null,
}

const verificationSlice = createSlice({
  name: 'verification',
  initialState,
  reducers: {
    resetVerification: () => initialState,
  },
})

export const { resetVerification } = verificationSlice.actions

export default verificationSlice.reducer