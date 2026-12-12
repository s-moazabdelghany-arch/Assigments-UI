# Smart Trip & Itinerary Planner

A React single-page app for planning trip days, activities, time, and estimated costs. It uses Vite, JavaScript, Tailwind CSS, Context, and a reducer. Data is saved in browser local storage so the itinerary remains available after refresh and while offline.

## Setup

```bash
npm install
npm run dev

The install script creates the MSW service worker in `public/` automatically.
```

Create a production build with `npm run build`, check the source with `npm run lint`, and preview the build with `npm run preview`.

## Seed 500+ activities

Run `npm run seed` to regenerate `src/seedData.json`. In the app, use **Load 500+ demo activities** to load the 504 sample activities into the planner. This is intended for local performance testing.

## Main features

- Add, edit, delete, rename, and archive trip activities and day columns.
- Activity title, notes, duration, estimated cost, and category tags.
- Automatic day and trip totals, budget progress, and an over-12-hour warning.
- Search and category filters reflected in URL query parameters.
- HTML drag-and-drop between days and Alt + Arrow Up/Down keyboard reordering.
- Ctrl/Cmd + Z, Ctrl/Cmd + Y, and Ctrl/Cmd + N shortcuts.
- Light/dark theme, EGP/USD/EUR display selection, and configurable budget.
- Local persistence, queued sync mutations, retry on reconnect, and a 45-second sync timer.
- Mock server responses for success, HTTP 500 rollback, and HTTP 409 conflict testing.
- Lazy-loaded activity and conflict dialogs, memoized activity cards, and a simple large-list reveal strategy.

## Architecture

`App` is the workspace shell. `Header` contains trip settings, `Toolbar` owns search and tag controls, `ItineraryBoard` renders active days, and each `DayColumn` renders its activities. `ActivityCard` is memoized so a card can avoid rendering when its props have not changed. Activity and conflict dialogs are loaded with `React.lazy` and displayed inside `Suspense`.

`TripProvider` exposes the trip state and mutation methods through Context. `tripReducer` is the only place that changes trip data. The provider stores snapshots for undo and redo, saves hydrated state to local storage, and maintains a queue of mutations waiting for the mock API. Search and tag selections are UI state rather than trip data. The toolbar writes them to `URLSearchParams`, so a filtered view can be refreshed or shared without changing the saved itinerary.

For an edit, the reducer updates the interface immediately and the provider queues a matching mutation. The API client sends queued work to the MSW endpoint. A successful response removes the mutation from the queue. An HTTP 500 response restores the saved snapshot for that mutation and displays a toast. A 409 response opens the conflict dialog with local and server values, allowing the user to keep the local draft or apply the server copy. The provider also listens for the browser `online` event and checks the queue every 45 seconds.

The board uses native HTML drag-and-drop. Activities can also be reordered with Alt + Arrow Up/Down while focused. The keyboard shortcuts are ignored when a form control is active. Dialogs support Escape and keep keyboard focus within their controls. The large-list view initially renders 30 matching cards and can reveal the rest; this is a lightweight windowing fallback rather than a scroll-position virtualizer.

One issue found during implementation was that a day move could remove an activity without inserting it into the target list when the target day was missing. The reducer now checks that the activity exists before returning a new state, then inserts it into the selected day at the requested index. This keeps the state update predictable and allows the day and trip totals to be recalculated from the same source data.

## Engineering notes and trade-offs

Local storage was selected because the project can work without a server and the data volume is suitable for a browser demo. MSW provides a controllable API boundary for testing delayed responses and failures without requiring a backend. The reducer keeps state transitions explicit, while transient modal visibility, form values, drag highlighting, and filters stay in component state. Currency selection changes formatting only; it does not perform live exchange-rate conversion.

The current large-list strategy limits the initial render to 30 activities and offers a control to reveal the remaining items. It reduces initial DOM work but is not a full viewport-based virtualizer. For a production release, a measured virtual list with scrolling and keyboard-accessibility testing would be a better option. Likewise, the included mock server is for local evaluation, not production synchronization or multi-user collaboration.

## Verification artifacts

See `docs/ACCESSIBILITY-AUDIT.md` and `docs/PERFORMANCE-TEST.md` for reproducible test steps and result templates. Fill in measured results after running the project in the target browser. Do not report an audit or performance trace as passed until it has actually been run.
