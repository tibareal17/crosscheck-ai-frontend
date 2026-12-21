import { memo, type RefObject } from 'react'
import { ArrowDown, ArrowUp, ArrowUpDown, Trash2 } from 'lucide-react'
import { Link } from 'react-router'

import type { VerificationResult } from '../../verification'
import { getOutcome, labels, type Sort, type SortKey } from '../historyTable'
import { ROW_HEIGHT, useVirtualRows } from '../hooks/useVirtualRows'
import styles from './HistoryTable.module.css'

const columns: { key: SortKey, label: string }[] = [
  { key: 'question', label: 'Question' },
  { key: 'createdAt', label: 'Date' },
  { key: 'models', label: 'Models' },
  { key: 'agreementScore', label: 'Agreement' },
  { key: 'outcome', label: 'Outcome' },
]

const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'short', year: 'numeric',
})
const timeFormat = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit', minute: '2-digit',
})

interface RowProps {
  rowIndex: number
  record: VerificationResult
  disabled: boolean
  onDelete: (record: VerificationResult) => void
}

const HistoryRow = memo(function HistoryRow({ rowIndex, record, disabled, onDelete }: RowProps) {
  const outcome = getOutcome(record)
  const date = new Date(record.createdAt)
  const shortId = record.id.startsWith('seed-') ? record.id : record.id.slice(0, 8)
  const models = record.responses.map(response => response.model.toUpperCase()).join(', ')

  return (
    <tr aria-rowindex={rowIndex} style={{ height: ROW_HEIGHT }}>
      <td>
        <Link
          to={'/history?id=' + encodeURIComponent(record.id)}
          title={record.question}
          className={styles.question}
        >
          {record.question}
        </Link>
        <small title={record.id}>{shortId}</small>
      </td>
      <td>
        <time dateTime={record.createdAt}>
          {dateFormat.format(date)}
          <small>{timeFormat.format(date)}</small>
        </time>
      </td>
      <td title={models}>{record.responses.length}</td>
      <td>
        <div className={styles.score}>
          <span aria-hidden="true"><i style={{ width: record.agreementScore + '%' }} /></span>
          {record.agreementScore}%
        </div>
      </td>
      <td><span className={styles[outcome]}>{labels[outcome]}</span></td>
      <td>
        <button
          type="button"
          className={styles.remove}
          aria-label={'Delete check ' + shortId}
          title="Delete check"
          disabled={disabled}
          onClick={() => onDelete(record)}
        >
          <Trash2 size={16} aria-hidden="true" />
        </button>
      </td>
    </tr>
  )
})

function Spacer({ height }: { height: number }) {
  if (height === 0) return null
  return (
    <tr aria-hidden="true">
      <td className={styles.spacer} colSpan={columns.length + 1} style={{ height }} />
    </tr>
  )
}

interface TableProps {
  viewport: RefObject<HTMLDivElement | null>
  records: VerificationResult[]
  sort: Sort
  onSort: (key: SortKey) => void
  deletingId: string | null
  onDelete: RowProps['onDelete']
}

export default function HistoryTable({ viewport, records, sort, onSort, deletingId, onDelete }: TableProps) {
  const { start, end, top, bottom } = useVirtualRows(viewport, records.length)

  return (
    <table className={styles.table} aria-label="Verification history" aria-rowcount={records.length + 1}>
      <thead>
        <tr aria-rowindex={1}>
          {columns.map(({ key, label }) => {
            const active = sort.key === key
            const Icon = !active ? ArrowUpDown : sort.direction === 'ascending' ? ArrowUp : ArrowDown
            return (
              <th key={key} scope="col" aria-sort={active ? sort.direction : undefined}>
                <button type="button" onClick={() => onSort(key)}>
                  {label} <Icon size={14} aria-hidden="true" />
                </button>
              </th>
            )
          })}
          <th scope="col" aria-label="Actions" />
        </tr>
      </thead>
      <tbody>
        <Spacer height={top} />
        {records.slice(start, end).map((record, offset) => (
          <HistoryRow
            key={record.id}
            rowIndex={start + offset + 2}
            record={record}
            disabled={deletingId !== null}
            onDelete={onDelete}
          />
        ))}
        <Spacer height={bottom} />
      </tbody>
    </table>
  )
}
