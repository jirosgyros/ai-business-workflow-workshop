# Prompt 02 — Turn model output into editable scope (8 minutes)

```text
Open public/app.js and inspect the TODO in the Interpret notes click handler.

Implement the smallest possible code change to fill in the existing HTML scope fields from the AI response. Do not redesign the UI.

Set project only if it is 'bathroom' or 'kitchen'. Set area only for a finite, positive number <=2000. Set the three checkboxes only if their values are actual booleans; leave an existing value unchanged if the result is null or missing, and tell me in #aiStatus which boxes the AI left as unknown, because the form starts with Demolition and Plumbing ticked and I may need to untick them myself. Show the missingInformation questions in #aiStatus as plain text. Never insert model output as innerHTML. Never overwrite an employee's edited values automatically during subsequent calls without a clear user action (clicking Interpret is explicit).

Explain in plain English how this protects against malformed or incomplete model outputs. Add a small unit test for any pure validation helper you create. Run npm test and npm run test:workshop and report actual results. If you add a new file under public/, you must also add it to the files list in server.js, otherwise the page stops loading. If area is null, clear the area field or show a visible warning so a stale value cannot be priced by mistake.
```

> Prerequisite: this needs a working model connection from [`01-connect-model.md`](01-connect-model.md) (an optional exercise that needs an API key). Without it, the interpret button returns "not connected".

**Success check:** Enter “175 sq ft kitchen with new electrical,” click Interpret, review the populated fields, and adjust them before pricing.
