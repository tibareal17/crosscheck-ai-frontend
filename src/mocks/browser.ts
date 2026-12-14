import { setupWorker } from 'msw/browser'

import { verificationHandlers } from './handlers/verificationHandlers'

export const worker = setupWorker(
  ...verificationHandlers,
)