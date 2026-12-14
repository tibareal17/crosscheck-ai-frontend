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
  H --> List["RecordList"]
  D --> List
  D --> Stats["summarize"]
  H --> Records["useRecords"]
  D --> Records
  Hook --> Run["runVerification thunk"]
  Records --> Load["loadHistory thunk"]
  H --> Delete["removeCheck thunk"]
  Run -->|POST| API["Fetch clients /api/verifications"]
  Load -->|GET| API
  Delete -->|DELETE by ID| API
  API --> MSW["MSW request handlers"]
  MSW --> Service["Scenario lookup and evaluation"]
  MSW --> Storage["Browser localStorage"]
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
- **Persistence.** MSW owns localStorage access. The app waits for worker registration before rendering. Only successful POST requests are saved. GET returns the list, the history query parameter selects a record, and DELETE removes it. Reset clears the current form without deleting saved checks.
- **Scale.** The list and summary operate on all saved checks. For a larger dataset, profile the list, consider pagination and virtualization, and move long-term storage to a backend. Concurrent browser tabs do not synchronize the Redux cache automatically.
