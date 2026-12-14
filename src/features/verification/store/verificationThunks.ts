import { createAsyncThunk } from '@reduxjs/toolkit'

import { createVerification } from '../api/verificationApi'

import type {
  VerificationRequest,
  VerificationResult,
} from '../types/verification'

export const runVerification = createAsyncThunk<
  VerificationResult,
  VerificationRequest,
  { rejectValue: string }
>(
  'verification/runVerification',
  async (request, { rejectWithValue }) => {
    try {
      return await createVerification(request)
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'An unexpected error occurred'

      return rejectWithValue(message)
    }
  }
)