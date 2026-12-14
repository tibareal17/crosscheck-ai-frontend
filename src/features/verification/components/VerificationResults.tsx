import { ExternalLink } from 'lucide-react'

import type { VerificationResult } from '../types/verification'
import styles from '../Verification.module.css'

function VerificationResults({ result }: { result: VerificationResult }) {
  const { agreementScore, responses, evidence } = result
  const unanimousError = agreementScore === 100 &&
    responses.every(response => response.verdict === 'refuted')

  return (
    <section className={styles.panel} aria-live="polite">
      <h2>Verification results</h2>
      <div>
        <div className={styles.score}>
          <strong>Model agreement</strong>
          <strong>{agreementScore}%</strong>
        </div>
        <progress max={100} value={agreementScore} aria-label="Model agreement" />
        {unanimousError && (
          <p className={styles.error}>All models agree, but the source contradicts their answer.</p>
        )}
      </div>

      <div className={styles.cards}>
        {responses.map(({ model, answer, verdict }) => (
          <article key={model}>
            <h3>{model.toUpperCase()}</h3>
            <strong>{answer}</strong>
            <span className={styles[verdict]}>{verdict}</span>
          </article>
        ))}
      </div>

      {evidence ? (
        <div>
          <h3>Reference answer</h3>
          <div className={styles.source}>
            <strong>{evidence.referenceAnswer}</strong>
            <a href={evidence.sourceUrl} target="_blank" rel="noopener noreferrer">
              {evidence.sourceName} <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      ) : (
        <p>No reference source is available. The answers remain unverified.</p>
      )}
    </section>
  )
}

export default VerificationResults
