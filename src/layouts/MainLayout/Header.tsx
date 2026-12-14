import { FlaskConical } from 'lucide-react'

import styles from './Header.module.css'

function Header() {
  return (
    <header className={styles.header}>
      <span className={styles.title}>
        Research Workspace
      </span>

      <div className={styles.badge}>
        <FlaskConical size={16} />
        <span>Demo Mode</span>
      </div>
    </header>
  )
}

export default Header