import { ChevronRight, Trash2 } from 'lucide-react'
import { Link } from 'react-router'

import type { VerificationResult } from '../../verification'
import styles from '../../../shared/Records.module.css'

interface Props {
  records: VerificationResult[]
  onDelete?: (record: VerificationResult) => void
  deletingId?: string | null
}

const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
})

function RecordList({ records, onDelete, deletingId }: Props) {
  return (
    <ul className={styles.list}>
      {records.map(item => {
        const wrong = item.responses.filter(r => r.verdict === 'refuted').length
        const uncertain = item.responses.some(r => r.verdict === 'uncertain')
        const outcome = wrong ? 'refuted' : uncertain ? 'uncertain' : 'verified'
        return (
          <li key={item.id}>
            <Link to={'/history?id=' + encodeURIComponent(item.id)} className={styles.record}>
              <div className={styles.summary}>
                <strong>{item.question}</strong>
                <small>
                  {dateFormat.format(new Date(item.createdAt))} · {item.responses.length} models
                </small>
              </div>
              <span className={styles.agreement}>{item.agreementScore}% agreement</span>
              <span className={styles[outcome]}>
                {wrong ? wrong + ' refuted' : uncertain ? 'Uncertain' : 'All verified'}
              </span>
              <ChevronRight size={17} aria-hidden="true" />
            </Link>
            {onDelete && (
              <button
                type="button"
                aria-label={'Delete ' + item.question}
                title="Delete check"
                className={styles.delete}
                disabled={Boolean(deletingId)}
                onClick={() => onDelete(item)}
              >
                <Trash2 size={17} aria-hidden="true" />
              </button>
            )}
          </li>
        )
      })}
    </ul>
  )
}

export default RecordList
