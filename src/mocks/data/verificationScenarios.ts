import type {
  Evidence,
  LlmModel,
} from '../../features/verification/types/verification'

interface VerificationScenario {
  question: string
  answers: Record<LlmModel, string>
  evidence: Evidence | null
}

export const verificationScenarios: VerificationScenario[] = [
  {
    question: 'What is the capital of Australia?',
    answers: {
      gpt: 'Canberra',
      claude: 'Canberra',
      gemini: 'Sydney',
    },
    evidence: {
      referenceAnswer: 'Canberra',
      sourceName: 'National Capital Authority',
      sourceUrl:
        'https://www.nca.gov.au/education/canberras-history/canberra-seat-government',
    },
  },
  {
    question: 'What is the capital of Canada?',
    answers: {
      gpt: 'Toronto',
      claude: 'Toronto',
      gemini: 'Toronto',
    },
    evidence: {
      referenceAnswer: 'Ottawa',
      sourceName: 'Government of Canada',
      sourceUrl:
        'https://www.canada.ca/en/immigration-refugees-citizenship/services/settle-canada/land-climate.html',
    },
  },
  {
    question: 'What is the capital of Australia in a fictional alternate world?',
    answers: {
      gpt: 'Sydney',
      claude: 'Melbourne',
      gemini: 'Perth',
    },
    evidence: null,
  },
]