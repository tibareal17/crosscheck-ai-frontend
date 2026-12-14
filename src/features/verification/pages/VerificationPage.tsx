import { useState } from 'react'

import {
  useAppDispatch,
  useAppSelector,
} from '../../../app/hooks'

import { runVerification } from '../store/verificationThunks'
import { resetVerification } from '../store/verificationSlice'

function VerificationPage() {
  const dispatch = useAppDispatch()

  const { request, result, status, error } = useAppSelector(
  state => state.verification
  )

  const [question, setQuestion] = useState(
    request?.question ?? 'What is the capital of Australia?'
  )

  function handleVerification() {
    dispatch(
      runVerification({
        question,
        models: ['gpt', 'claude', 'gemini'],
      })
    )
  }

  return (
    <section>
      <h1>Verification</h1>

      <label htmlFor="question">Question</label>

      <input
        id="question"
        value={question}
        onChange={event => setQuestion(event.target.value)}
      />

      <button
        onClick={handleVerification}
        disabled={status === 'loading' || !question.trim()}
      >
        Run Verification
      </button>

      <button
        onClick={() => dispatch(resetVerification())}
        disabled={status === 'loading'}
      >
        Reset
      </button>

      {status === 'loading' && <p>Analyzing responses...</p>}

      {status === 'error' && (
        <p role="alert">{error}</p>
      )}

      {status === 'success' && result && (
        <div>
          <h2>Verification Results</h2>

          <p>{result.question}</p>

          <p>
            Agreement Score: {result.agreementScore}%
          </p>

          {result.responses.map(response => (
            <div key={response.model}>
              <h3>{response.model.toUpperCase()}</h3>

              <p>Answer: {response.answer}</p>
              <p>Verdict: {response.verdict}</p>
            </div>
          ))}

          {result.evidence ? (
            <div>
              <h3>Evidence</h3>

              <p>
                Reference answer: {result.evidence.referenceAnswer}
              </p>

              <a
                href={result.evidence.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {result.evidence.sourceName}
              </a>
            </div>
          ) : (
            <p>No evidence available.</p>
          )}
        </div>
      )}
    </section>
  )
}

export default VerificationPage