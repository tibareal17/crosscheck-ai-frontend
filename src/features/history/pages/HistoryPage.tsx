import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { ArrowLeft, Plus, Search } from 'lucide-react'

import { useAppDispatch, useAppSelector } from '../../../app/hooks'
import { resetVerification, VerificationResults, type VerificationResult } from '../../verification'
import { useRecords } from '../hooks/useRecords'
import { removeCheck } from '../store/historySlice'
import RecordList from '../components/RecordList'
import styles from '../../../shared/Records.module.css'

function HistoryPage() {
  const { items, status, loading, error, retry, deletingId } = useRecords()
  const currentId = useAppSelector(state => state.verification.result?.id)
  const dispatch = useAppDispatch()
  const [params] = useSearchParams()
  const [query, setQuery] = useState('')
  const id = params.get('id')
  const selected = items.find(item => item.id === id)
  const visible = items.filter(item =>
    item.question.toLowerCase().includes(query.trim().toLowerCase())
  )

  async function handleDelete(item: VerificationResult) {
    if (!window.confirm('Delete this check?\n\n' + item.question)) return
    const action = await dispatch(removeCheck(item.id))
    if (removeCheck.fulfilled.match(action) && currentId === item.id) {
      dispatch(resetVerification())
    }
  }

  if (loading) return <p role="status">Loading history…</p>
  if (status === 'error') return <p role="alert">{error} <button onClick={retry}>Retry</button></p>

  if (id) {
    return (
      <section className={styles.page}>
        <Link className={styles.back} to="/history"><ArrowLeft size={16} /> All checks</Link>
        <h1>{selected?.question ?? 'Check not found'}</h1>
        {selected && <VerificationResults result={selected} />}
      </section>
    )
  }

  return (
    <section className={styles.page}>
      <div className={styles.row}>
        <div>
          <h1>History</h1>
          <p>Checks saved in this browser, newest first.</p>
        </div>
        <Link className={styles.primary} to="/verification"><Plus size={18} /> New check</Link>
      </div>
      {error && <p role="alert">{error}</p>}
      <div className={styles.panel}>
        <div className={styles.row}>
          <h2>Saved checks ({visible.length})</h2>
          <label className={styles.search}>
            <Search size={17} aria-hidden="true" />
            <input
              type="search"
              placeholder="Search questions"
              aria-label="Search questions"
              value={query}
              onChange={event => setQuery(event.target.value)}
            />
          </label>
        </div>
        {visible.length > 0 ? (
          <RecordList records={visible} deletingId={deletingId} onDelete={handleDelete} />
        ) : (
          <p className={styles.empty}>
            {items.length ? 'No matching questions. Try another search.' : 'Run a verification to save your first check.'}
          </p>
        )}
      </div>
    </section>
  )
}

export default HistoryPage
