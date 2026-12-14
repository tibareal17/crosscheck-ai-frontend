import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { runVerification, type VerificationResult } from '../../verification'
import { deleteRecord, getHistory } from '../api/historyApi'

interface HistoryState {
  items: VerificationResult[]
  status: 'idle' | 'loading' | 'ready' | 'error'
  error: string | null
  deletingId: string | null
}

const initialState: HistoryState = {
  items: [],
  status: 'idle',
  error: null,
  deletingId: null,
}

export const loadHistory = createAsyncThunk('history/load', getHistory, {
  // StrictMode may run the loading effect twice.
  condition: (_, { getState }) => {
    const { history } = getState() as { history: HistoryState }
    return history.status !== 'loading'
  },
})

export const removeCheck = createAsyncThunk('history/remove', deleteRecord)

const historySlice = createSlice({
  name: 'history',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(loadHistory.pending, state => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(loadHistory.fulfilled, (state, action) => {
        if (state.status !== 'loading') return
        state.items = action.payload
        state.status = 'ready'
      })
      .addCase(loadHistory.rejected, (state, action) => {
        if (state.status !== 'loading') return
        state.status = 'error'
        state.error = action.error.message ?? 'Failed to load history.'
      })
      .addCase(runVerification.fulfilled, (state, action) => {
        // The first GET must include records saved before the page was opened.
        if (state.status === 'ready') {
          state.items.unshift(action.payload)
        } else {
          state.status = 'idle'
        }
        state.error = null
      })
      .addCase(removeCheck.pending, (state, action) => {
        state.deletingId = action.meta.arg
        state.error = null
      })
      .addCase(removeCheck.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item.id !== action.payload)
        state.deletingId = null
      })
      .addCase(removeCheck.rejected, (state, action) => {
        state.error = action.error.message ?? 'Delete failed.'
        state.deletingId = null
      })
  },
})

export default historySlice.reducer
