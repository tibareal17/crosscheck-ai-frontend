import { NavLink } from 'react-router'
import {
  LayoutDashboard,
  ShieldCheck,
  History,
  ScanSearch,
} from 'lucide-react'

import styles from './Sidebar.module.css'

const navigationItems = [
  {
    label: 'Dashboard',
    path: '/',
    icon: LayoutDashboard,
  },
  {
    label: 'Verification',
    path: '/verification',
    icon: ScanSearch,
  },
  {
    label: 'History',
    path: '/history',
    icon: History,
  },
]

function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <ShieldCheck size={30} />
        <span>CrossCheck AI</span>
      </div>

      <nav className={styles.navigation} aria-label="Main navigation">
        {navigationItems.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            className={({ isActive }) =>
              isActive
                ? `${styles.link} ${styles.active}`
                : styles.link
            }
          >
            <Icon size={20} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar