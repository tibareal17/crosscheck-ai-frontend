# Application architecture

## Component and data flow

```mermaid
flowchart TD
  App["BrowserRouter + Redux Provider"] --> Layout["MainLayout / Outlet"]
  Layout --> V["VerificationPage"]
  Layout --> H["HistoryPage"]
  Layout --> D["DashboardPage"]
  V -->|props| Form["VerificationForm"]
  Form -->|onVerify| Hook["useVerification"]
  V --> Hook
  V --> Results["VerificationResults"]
  H --> Results
  H --> Table["HistoryTable"]
  Table --> Window["useVirtualRows"]
  Table --> Row["HistoryRow (memo)"]
  D --> List["RecordList"]

  D --> Stats["summarize"]
  H --> Records["useRecords"]
  D --> Records
  Hook --> Run["runVerification thunk"]
  Records --> Load["loadHistory thunk"]
  H --> Delete["removeCheck thunk"]
  Run -->|POST| API["Fetch clients /api/verifications"]
  Load -->|GET| API
  Delete -->|DELETE by ID| API
  API --> Client["apiFetch"]
  Client --> MSW["MSW request handlers"]
  MSW --> Service["Scenario lookup and evaluation"]
  MSW --> Storage["User checks and deleted seed IDs in localStorage"]
  MSW --> Seed["5,000 generated checks in memory"]
  Run -->|pending, fulfilled, rejected| Current["Redux verification slice"]
  Run -->|fulfilled| History["Redux history slice"]
  Load --> History
  Delete --> History
  History -->|selector| Records
  Current -->|selector| Hook
```

## Decisions and trade-offs

- **Feature-based organization.** A verification change stays close to its UI, types, state and API client. A global folder per technical layer is simpler initially but distributes a single change across the application. Feature exports keep dependencies visible. The history module consumes the verification result contract and the dashboard uses history exports.
- **Container and presenter.** VerificationPage binds the custom hook to the form and results. The form manages an editable draft and calls a callback. The results view takes props and is reused by History. Neither presenter needs a Redux store to describe its UI.
- **State ownership.** Redux Toolkit handles asynchronous state shared across routes. Context and useReducer would require custom handling of the request lifecycle. The history slice reacts to successful verification and loads records on demand. Dashboard derives totals rather than maintaining a second writable copy.
- **Persistence.** The mock API merges generated records with user checks. Only user checks and deleted seed IDs persist in localStorage. Browser tabs do not synchronize Redux state automatically.
- **Route loading.** React.lazy splits all three page modules. Suspense wraps the outlet, keeping the navigation available. apiFetch shares a worker startup promise across requests. Dashboard and History request data on mount. Verification requests data on submit.
- **Rendering.** HistoryPage filters and sorts a copy of the records. HistoryTable renders a window of 64 px rows with five extra rows on either side. Spacer rows preserve scroll height. All records remain in memory, so larger datasets may eventually require server-side filtering and pagination.
