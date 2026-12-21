import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { ArrowLeft, Plus, RotateCcw, Search } from 'lucide-react'

import { useAppDispatch, useAppSelector } from '../../../app/hooks'
import { resetVerification, VerificationResults, type VerificationResult } from '../../verification'
import { useRecords } from '../hooks/useRecords'
import { removeCheck } from '../store/historySlice'
import HistoryTable from '../components/HistoryTable'
import { defaultSort, labels, selectRecords, type Outcome, type SortKey } from '../historyTable'
import table from '../components/HistoryTable.module.css'
import styles from '../../../shared/Records.module.css'

function HistoryPage() {
  const { items, status, loading, error, retry, deletingId } = useRecords()
  const currentId = useAppSelector(state => state.verification.result?.id)
  const dispatch = useAppDispatch()
  const [params] = useSearchParams()
  const [query, setQuery] = useState('')
  const [outcome, setOutcome] = useState<Outcome | 'all'>('all')
  const [modelCount, setModelCount] = useState('all')
  const [sort, setSort] = useState(defaultSort)
  const viewport = useRef<HTMLDivElement>(null)
  const id = params.get('id')

  const visible = useMemo(
    () => id ? [] : selectRecords(items, query, outcome, modelCount, sort),
    [id, items, query, outcome, modelCount, sort],
  )

  useEffect(() => {
    viewport.current?.scrollTo({ top: 0 })
  }, [query, outcome, modelCount, sort])

  function handleSort(key: SortKey) {
    setSort(previous => ({
      key,
      direction: previous.key === key && previous.direction === 'ascending'
        ? 'descending'
        : 'ascending',
    }))
  }

  function resetFilters() {
    setQuery('')
    setOutcome('all')
    setModelCount('all')
    setSort(defaultSort)
  }

  const handleDelete = useCallback(async (item: VerificationResult) => {
    if (!window.confirm('Delete check ' + item.id + '?\n\n' + item.question)) return
    const action = await dispatch(removeCheck(item.id))
    if (removeCheck.fulfilled.match(action) && currentId === item.id) {
      dispatch(resetVerification())
    }
  }, [currentId, dispatch])

  if (loading) return <p role="status">Loading history…</p>
  if (status === 'error') return <p role="alert">{error} <button onClick={retry}>Retry</button></p>

  if (id) {
    const selected = items.find(item => item.id === id)
    return (
      <section className={styles.page}>
        <Link className={styles.back} to="/history"><ArrowLeft size={16} /> Back to history</Link>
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
          <p>Explore generated examples and checks saved in this browser.</p>
        </div>
        <Link className={styles.primary} to="/verification"><Plus size={18} /> New check</Link>
      </div>
      {error && <p role="alert">{error}</p>}
      <div className={table.panel}>
        <div className={table.toolbar}>
          <label className={table.search}>
            <Search size={17} aria-hidden="true" />
            <input
              type="search"
              placeholder="Search by question or ID"
              aria-label="Search by question or ID"
              value={query}
              onChange={event => setQuery(event.target.value)}
            />
          </label>
          <select
            aria-label="Outcome"
            value={outcome}
            onChange={event => setOutcome(event.target.value as Outcome | 'all')}
          >
            <option value="all">All outcomes</option>
            {Object.entries(labels).map(([key, label]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>
          <select
            aria-label="Model count"
            value={modelCount}
            onChange={event => setModelCount(event.target.value)}
          >
            <option value="all">Any model count</option>
            <option value="2">2 models</option>
            <option value="3">3 models</option>
          </select>
          <button type="button" onClick={resetFilters}>
            <RotateCcw size={15} aria-hidden="true" /> Reset
          </button>
        </div>
        {visible.length > 0 ? (
          <div className={table.viewport} ref={viewport} tabIndex={0} role="region" aria-label="Scrollable history">
            <HistoryTable
              viewport={viewport}
              records={visible}
              sort={sort}
              onSort={handleSort}
              deletingId={deletingId}
              onDelete={handleDelete}
            />
          </div>
        ) : (
          <p className={table.empty}>
            {items.length ? 'No matching checks. Try resetting the filters.' : 'Run a verification to save your first check.'}
          </p>
        )}
        <div className={table.footer}>
          <span role="status">{visible.length} of {items.length} checks</span>
          <span>Mixed = models received different verdicts.</span>
        </div>
      </div>
    </section>
  )
}

export default HistoryPage
