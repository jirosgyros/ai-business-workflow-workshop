# Prompt 04 — Adapt the app to MY business (optional / take-home)

The starter includes **data/rate-card-template.csv**, which you can replace with your own non-sensitive example rates. The built-in importer accepts exactly five rows with keys `bathroom`, `kitchen`, `demolition`, `plumbing`, `electrical` and columns `key,label,unit,rate`.

If you have Excel or Google Sheets: **make a copy**, remove confidential information, and export just the relevant tab as CSV. Do NOT paste customer financial or confidential pricing information into a public chat or upload it to a coding assistant without company permission.

```text
Help me adapt this renovation quoting prototype to my business and my OWN pricing structure. I may be new to coding.

First ask me to describe my business and which services I actually quote, in one short question. Then help me identify the rate sheet columns and units, but DO NOT assume all businesses charge per square foot.

The existing CSV importer works only with the five workshop items. If my business needs different services, propose a minimal new schema for items, units (hour, sqft, each, fixed, etc.), quantities and rates. Ask me to confirm how each line should be calculated. Modify the rate-card import, pricing engine, UI, and tests together, keeping price math deterministic and well tested.

Do not invent my prices or assume raw costs are sale prices. Distinguish labor rates, material costs, markup, tax, allowances, and discounts if relevant. Highlight missing fields and unsupported pricing cases rather than guessing. Never automatically send quotes or publish customer-facing numbers without explicit review.

Keep data and pricing on the business-controlled side. Do not send my entire price sheet to a model by default; only share the minimum necessary scope and approved metadata. Provide an example import template based on my approved information. Explain edits in simple language.
```

**Success check:** Your own rate card loads, pricing logic is explainable, and at least three tests verify your business's calculations.
