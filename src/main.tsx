import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { Provider } from 'react-redux'

import App from './app/App'
import { store } from './app/store'
import './styles/global.css'

async function enableMocking() {
  // This academic demo has no live backend. Preview builds also use MSW.
  const { worker } = await import('./mocks/browser')

  return worker.start({
    onUnhandledFrame: 'bypass',
  })
}

enableMocking().then(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <Provider store={store}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </Provider>
    </StrictMode>,
  )
}).catch(() => {
  const root = document.getElementById('root')
  if (root) root.textContent = 'Demo API unavailable. Open the app on localhost or HTTPS and reload.'
})
