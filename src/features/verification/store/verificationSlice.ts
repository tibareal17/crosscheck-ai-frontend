import { createSlice } from '@reduxjs/toolkit'

import { runVerification } from './verificationThunks'

import type {
  VerificationRequest,
  VerificationResult,
} from '../types/verification'

interface VerificationState {
  request: VerificationRequest | null
  result: VerificationResult | null
  status: 'idle' | 'loading' | 'success' | 'error'
  error: string | null
}

const initialState: VerificationState = {
  request: null,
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

  extraReducers: builder => {
    builder
      .addCase(runVerification.pending, (state, action) => {
        state.request = action.meta.arg
        state.status = 'loading'
        state.error = null
        state.result = null
      })

      .addCase(runVerification.fulfilled, (state, action) => {
        state.status = 'success'
        state.result = action.payload
      })

      .addCase(runVerification.rejected, (state, action) => {
        state.status = 'error'
        state.error = action.payload ?? 'Verification failed'
      })
  },
})

export const { resetVerification } = verificationSlice.actions

export default verificationSlice.reducer