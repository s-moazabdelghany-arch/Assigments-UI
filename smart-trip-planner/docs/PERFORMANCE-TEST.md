# Performance test record

Status: Not yet measured. This file is a procedure and report template, not a fabricated profiler export.

## Test procedure

1. Run `npm run seed` and start the app.
2. Select **Load 500+ demo activities**.
3. Open Chrome DevTools Performance or React Developer Tools Profiler.
4. Record a search interaction, an activity edit, and a drag-and-drop move.
5. Export the trace or profiler capture into this directory.

## 150–250 word analysis

Write the analysis after inspecting the exported trace. Include the slowest interaction, the components that rendered, whether sibling day columns rendered unnecessarily, the effect of `React.memo` and memoized selectors, and any remaining bottleneck. Include the test machine and browser version. Do not claim measured improvements without comparing actual recordings.

## Build evidence

Run `npm run build` and save a screenshot of the terminal output showing the generated lazy-loaded chunks. Add the screenshot to this directory after the build succeeds.
