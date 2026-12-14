import { useState } from 'react'
import { RotateCcw, ScanSearch } from 'lucide-react'

import type { LlmModel, VerificationRequest } from '../types/verification'
import styles from '../Verification.module.css'

const examples = [
  { label: 'Australia', question: 'What is the capital of Australia?' },
  { label: 'Canada', question: 'What is the capital of Canada?' },
  {
    label: 'Fictional world',
    question: 'What is the capital of Australia in a fictional alternate world?',
  },
]

const allModels: LlmModel[] = ['gpt', 'claude', 'gemini']
const modelNames: Record<LlmModel, string> = { gpt: 'GPT', claude: 'Claude', gemini: 'Gemini' }
const defaultRequest: VerificationRequest = {
  question: examples[0].question,
  models: allModels,
}

interface Props {
  initialRequest: VerificationRequest | null
  isLoading: boolean
  onVerify: (request: VerificationRequest) => void
  onClear: () => void
}

function VerificationForm({ initialRequest, isLoading, onVerify, onClear }: Props) {
  const [draft, setDraft] = useState(initialRequest ?? defaultRequest)
  const { question, models } = draft
  const canSubmit = question.trim().length > 0 && models.length >= 2 && !isLoading

  function update(next: VerificationRequest) {
    setDraft(next)
    // The previous answer no longer describes the current form.
    if (initialRequest) onClear()
  }

  function toggleModel(model: LlmModel) {
    const selected = models.includes(model)
      ? models.filter(item => item !== model)
      : [...models, model]
    update({ question, models: selected })
  }

  return (
    <form
      className={styles.panel}
      onSubmit={event => {
        event.preventDefault()
        if (canSubmit) onVerify({ question: question.trim(), models })
      }}
    >
      <fieldset disabled={isLoading}>
        <label htmlFor="question" className={styles.label}>Question</label>
        <textarea
          id="question"
          value={question}
          rows={2}
          required
          onChange={event => update({ question: event.target.value, models })}
        />
        <div className={styles.examples}>
          <span>Try an example</span>
          {examples.map(example => (
            <button
              key={example.label}
              type="button"
              onClick={() => update({ question: example.question, models })}
            >
              {example.label}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset disabled={isLoading}>
        <legend className={styles.label}>Select models</legend>
        <div className={styles.models}>
          {allModels.map(model => (
            <label key={model}>
              <input
                type="checkbox"
                checked={models.includes(model)}
                onChange={() => toggleModel(model)}
              />
              {modelNames[model]}
            </label>
          ))}
        </div>
        {models.length < 2 && <p role="alert">Select at least two models.</p>}
      </fieldset>

      <div className={styles.actions}>
        <button type="button" disabled={isLoading} onClick={() => update(defaultRequest)}>
          <RotateCcw size={16} aria-hidden="true" /> Reset
        </button>
        <button type="submit" className={styles.primary} disabled={!canSubmit}>
          <ScanSearch size={18} aria-hidden="true" />
          {isLoading ? 'Checking…' : 'Run Verification'}
        </button>
      </div>
    </form>
  )
}

export default VerificationForm
