# Prompt 02 — Turn model output into editable scope (8 minutes)

```text
Open public/app.js and inspect the TODO in the Interpret notes click handler.

Implement the smallest possible code change to fill in the existing HTML scope fields from the AI response. Do not redesign the UI.

Set project only if it is 'bathroom' or 'kitchen'. Set area only for a finite, positive number <=2000. Set the three checkboxes only if their values are actual booleans; leave an existing value unchanged if the result is null or missing. Show the missingInformation questions in #aiStatus as plain text. Never insert model output as innerHTML. Never overwrite an employee's edited values automatically during subsequent calls without a clear user action (clicking Interpret is explicit).

Explain in plain English how this protects against malformed or incomplete model outputs. Add a small unit test for any pure validation helper you create. Run npm test and report actual results, including the intentionally failing approval test.
```

**Success check:** Enter “100 sq ft bathroom, remove old fixtures, move plumbing,” click Interpret, review the populated fields, and adjust them before pricing.
