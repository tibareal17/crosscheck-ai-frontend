import { Routes, Route } from 'react-router'
import DashboardPage from '../features/dashboard/pages/DashboardPage'
import VerificationPage from '../features/verification/pages/VerificationPage'
import HistoryPage from '../features/history/pages/HistoryPage'

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<DashboardPage />} />
      <Route path="/verification" element={<VerificationPage />} />
      <Route path="/history" element={<HistoryPage />} />
      <Route path="*" element={<h1>404 — Page not found</h1>} />
    </Routes>
  )
}

export default AppRoutes