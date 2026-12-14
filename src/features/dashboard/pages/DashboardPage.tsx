import { Link } from 'react-router'
import { ArrowRight, ChartColumn, ClipboardCheck, MessagesSquare, Plus, TriangleAlert } from 'lucide-react'

import { RecordList, useRecords } from '../../history'
import { summarize } from '../summarize'
import styles from '../../../shared/Records.module.css'

const verdicts = ['verified', 'refuted', 'uncertain'] as const

function DashboardPage() {
  const { items, loading, status, error, retry } = useRecords()
  if (loading) return <p role="status">Loading dashboard…</p>
  if (status === 'error') return <p role="alert">{error} <button onClick={retry}>Retry</button></p>

  const { counts, responses, average, consensusErrors } = summarize(items)
  const metrics = [
    { label: 'Checks', value: items.length, icon: ClipboardCheck },
    { label: 'Model answers', value: responses, icon: MessagesSquare },
    { label: 'Avg. agreement', value: average === null ? '—' : average + '%', icon: ChartColumn },
    { label: 'Refuted answers', value: counts.refuted, icon: TriangleAlert },
  ]

  return (
    <section className={styles.page}>
      <div className={styles.row}>
        <div>
          <h1>Dashboard</h1>
          <p>Model agreement and source verification across your demo checks.</p>
        </div>
        <Link className={styles.primary} to="/verification"><Plus size={18} /> New check</Link>
      </div>
      <div className={styles.metrics}>
        {metrics.map(({ icon: Icon, label, value }) => (
          <article key={label} className={styles.panel}>
            <div><Icon size={18} aria-hidden="true" /> {label}</div>
            <strong>{value}</strong>
          </article>
        ))}
      </div>
      {items.length > 0 && (
        <div className={styles.insights}>
          <section className={styles.panel}>
            <h2>Evidence by answer</h2>
            {verdicts.map(verdict => (
              <div className={styles.bar} key={verdict}>
                <span>{verdict}</span>
                <div aria-hidden="true">
                  <div style={{ width: (100 * counts[verdict] / responses) + '%' }} />
                </div>
                <strong>{counts[verdict]}</strong>
              </div>
            ))}
          </section>
          <section className={styles.panel}>
            <h2>When agreement fails</h2>
            <strong className={styles.highlight}>{consensusErrors} of {items.length}</strong>
            <p>Checks where all selected models agreed on an answer contradicted by the source.</p>
          </section>
        </div>
      )}
      <section className={styles.panel}>
        <div className={styles.row}>
          <h2>Recent checks</h2>
          <Link className={styles.back} to="/history">View history <ArrowRight size={16} /></Link>
        </div>
        {items.length ? <RecordList records={items.slice(0, 5)} /> : (
          <p className={styles.empty}>
            No checks yet. Try the Canada example to see how unanimous answers can still be wrong.
          </p>
        )}
      </section>
    </section>
  )
}

export default DashboardPage
