// Both development and preview use the demo API. Start it on the first request.
let ready: Promise<void> | undefined

async function startMockApi() {
  const { worker } = await import('../mocks/browser')
  await worker.start({ onUnhandledFrame: 'bypass' })
}

export async function apiFetch(url: string, options?: RequestInit): Promise<Response> {
  // Concurrent requests must wait for the same worker before calling fetch.
  ready ??= startMockApi().catch(() => {
    ready = undefined
    throw new Error('Demo API unavailable. Use localhost or HTTPS and retry.')
  })
  await ready
  return fetch(url, options)
}
