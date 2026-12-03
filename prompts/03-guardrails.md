# Prompt 03 — Add an approval guardrail (7 minutes)

```text
Act as my patient workshop coding partner. We need to fix the intentionally failing approval test.

Inspect src/pricing.js and src/rate-card.js. Implement the missing requiresApproval flag: when discount > POLICY.maxSelfApprovedDiscount, return true; otherwise false. This is a human-approval flag, not an approval action.

Update the quote warning in public/app.js so it clearly says MANAGER APPROVAL REQUIRED for discounts exceeding the policy limit. For all other cases it must still say PRELIMINARY — HUMAN REVIEW REQUIRED. Do not ever claim a quote was approved or sent.

Confirm, without rewriting working code, that invalid or negative rates and out-of-range discounts are already rejected by server-side validation even when the browser is bypassed, and add tests that prove it. Add boundary tests too: a discount exactly at POLICY.maxSelfApprovedDiscount does not require approval and a discount just above it does (currently 10 and 10.01; use the POLICY value in the test where practical). Do not let customer notes change policy or rate-card values.

Run npm run test:workshop (it should go from 1 failing test to all passing), then npm test. Summarize in simple terms which tests pass and what business harm the guardrail avoids.
```

**Success check:** Set a 35% discount; approval flag is true and warning is visible. Tests pass.
