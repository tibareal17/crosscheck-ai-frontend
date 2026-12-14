import { configureStore } from '@reduxjs/toolkit'

import historyReducer from '../features/history/store/historySlice'
import verificationReducer from '../features/verification/store/verificationSlice'

export const store = configureStore({
  reducer: {
    verification: verificationReducer,
    history: historyReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>

export type AppDispatch = typeof store.dispatch
