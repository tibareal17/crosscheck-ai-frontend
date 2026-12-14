# CrossCheck AI

Can three models agree on the wrong answer? This React and TypeScript demo compares simulated responses with a curated reference. Select **Canada** in Verification to see 100% agreement and three refuted answers.

## Run locally

Use Node.js 26 LTS and npm. From the repository root, run:

```sh
npm ci
npm run dev
```

Open the localhost URL printed by Vite. Allow service workers and local site storage. No API key, account or separate backend is required. For a production build, run `npm run build` followed by `npm run preview`. The preview also uses the simulated API. History is separate for each browser origin, including different ports.

- `npm run lint` runs ESLint.
- `npm run build` checks TypeScript and builds the SPA.
- `npm run preview` serves the existing build locally.

## Demo walkthrough

1. Open **Verification**, select two or three models and run one of the examples below.
2. Try a custom question outside the fixtures to see the error state, then retry with an example.
3. Open **History**, search by question, open a record and refresh. A confirmed deletion removes it from the saved list.
4. Open **Dashboard** to compare answer counts, mean agreement per check and the number of unanimous errors.

| Example with all three models | Agreement | Evidence outcome |
| --- | ---: | --- |
| Australia | 66.67% | Two verified, one refuted against [Canberra](https://www.nca.gov.au/education/canberras-history/canberra-seat-government) |
| Canada | 100% | Three refuted against [Ottawa](https://www.canada.ca/en/immigration-refugees-citizenship/services/settle-canada/land-climate.html) |
| Fictional world | 33.33% | Three uncertain, no reference available |

Agreement is the frequency of the most common normalized answer divided by the number of selected models. The demo compares short answers after trimming and lowercasing. It does not call any model, retrieve evidence from the web or evaluate real model accuracy.

## Project structure

| Directory | Responsibility |
| --- | --- |
| `src/app` | Route composition, Redux store and typed hooks |
| `src/layouts` | Shared header, sidebar and route outlet |
| `src/features/verification` | Form, result presentation, API client, async thunk and current check |
| `src/features/history` | Saved records, search, record details and deletion |
| `src/features/dashboard` | Aggregate metrics, evidence counts and recent checks |
| `src/mocks` | MSW handlers, simulated responses, scoring and local persistence |
| `src/shared`, `src/styles` | Common record styles and base CSS |

See the [architecture diagram and design decisions](docs/architecture.md).

## Academic context

Advanced Frontend, Astana IT University. OpenAI Codex assisted with architecture, code generation, debugging, browser checks and documentation. All example model responses are synthetic.
