import VerificationForm from '../components/VerificationForm'
import VerificationResults from '../components/VerificationResults'
import { useVerification } from '../hooks/useVerification'
import styles from '../Verification.module.css'

function VerificationPage() {
  const { request, result, error, isLoading, verify, reset } = useVerification()

  return (
    <section className={styles.page}>
      <div>
        <h1>Verification</h1>
        <p>Compare simulated model answers against a reference source.</p>
      </div>

      <VerificationForm
        initialRequest={request}
        isLoading={isLoading}
        onVerify={verify}
        onClear={reset}
      />

      {isLoading && <p role="status">Comparing responses…</p>}
      {error && <p role="alert" className={styles.error}>{error} Try an example above.</p>}
      {result && <VerificationResults result={result} />}
    </section>
  )
}

export default VerificationPage
