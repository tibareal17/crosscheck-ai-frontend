import { NavLink } from 'react-router'
import AppRoutes from './AppRoutes'

function App() {
  return (
    <>
      <nav>
        <NavLink to="/">Dashboard</NavLink>
        {' | '}
        <NavLink to="/verification">Verification</NavLink>
        {' | '}
        <NavLink to="/history">History</NavLink>
      </nav>

      <main>
        <AppRoutes />
      </main>
    </>
  )
}

export default App