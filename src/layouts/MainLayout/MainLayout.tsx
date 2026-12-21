import { Suspense } from 'react'
import { Outlet } from 'react-router'

import Sidebar from './Sidebar'
import Header from './Header'
import styles from './MainLayout.module.css'

function MainLayout() {
  return (
    <div className={styles.layout}>
      <Sidebar />

      <div className={styles.workspace}>
        <Header />

        <main className={styles.content}>
          <Suspense fallback={<p role="status">Loading page…</p>}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  )
}

export default MainLayout