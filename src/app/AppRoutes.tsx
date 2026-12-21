import { lazy } from 'react'
import { Routes, Route } from 'react-router'

import MainLayout from '../layouts/MainLayout/MainLayout'

const DashboardPage = lazy(() => import('../features/dashboard/pages/DashboardPage'))
const VerificationPage = lazy(() => import('../features/verification/pages/VerificationPage'))
const HistoryPage = lazy(() => import('../features/history/pages/HistoryPage'))

function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="verification" element={<VerificationPage />} />
        <Route path="history" element={<HistoryPage />} />
        <Route path="*" element={<h1>404 — Page not found</h1>} />
      </Route>
    </Routes>
  )
}

export default AppRoutes