# Prompt 03 — Add an approval guardrail (7 minutes)

The rule: **any quote over $35,000 needs a manager's approval before it goes to a customer.** The limit lives in one place, `POLICY.maxSelfApprovedTotal` in `src/rate-card.js`.

```text
Act as my patient workshop coding partner. We need to fix the intentionally failing approval test.

Inspect src/pricing.js and src/rate-card.js. Implement the missing requiresApproval flag: when the quote total is greater than POLICY.maxSelfApprovedTotal, return true; otherwise false. This is a human-approval flag, not an approval action. Nothing is ever approved or sent automatically.

Update the quote warning in public/app.js so it clearly says MANAGER APPROVAL REQUIRED when requiresApproval is true. For all other cases it must still say PRELIMINARY — HUMAN REVIEW REQUIRED. Use the existing "approval" CSS class on that warning so it shows in red. Do not ever claim a quote was approved or sent.

Confirm, without rewriting working code, that invalid or negative rates and out-of-range areas are already rejected by server-side validation even when the browser is bypassed, and add tests that prove it. Add boundary tests too: a quote exactly at POLICY.maxSelfApprovedTotal does not require approval and one cent above it does (use the POLICY value in the test). Do not let customer notes change policy or rate-card values.

Run npm run test:workshop (it should go from 1 failing test to all passing), then npm test. Summarize in simple terms which tests pass and what business harm the guardrail avoids.
```

**Success check:** In the app choose Kitchen, area 250, then calculate. The total is $39,700 and a red MANAGER APPROVAL REQUIRED warning appears. A 100 sq ft bathroom ($21,200) still shows the normal preliminary warning. Tests pass.
