# 45-minute workshop — Vibe coding for nontechnical attendees

**What attendees do:** Open a partially built renovation quoting app, copy a series of prompts into their preferred AI coding assistant, review changes, run tests, and adapt the workflow. Not everyone must finish every step.

**What is already built:** Single working web page; manual intake; sample rate card; deterministic estimate calculator; CSV rate card import; draft JSON download; starter tests.

**What attendees build:** A real provider-specific AI interpreter, AI-to-form mapping, policy guardrail, and a repeatable test/improve habit. Real website form integration, PDF proposals, saved quotes, and fully flexible pricing are **follow-on exercises**, not covertly completed features.

**Bring:** Laptop, Node.js 20+, a browser, an AI coding assistant capable of editing project files, and (optional) an API key for OpenAI/Anthropic/Gemini. A chat subscription does not always grant API access. Use sample data. No automation SaaS required.

## Pacing

| Time | Activity | Prompt | Milestone |
|---|---|---|---|
| 0–3 | Download repo, run app, meet the scaffold | `00-orientation.md` | Basic estimate works |
| 3–15 | Select provider and connect real interpretation API | `01-connect-model.md` | Model returns structured scope (or clear credentials warning) |
| 15–23 | Apply extracted fields to quote form | `02-map-fields.md` | AI suggests editable project fields |
| 23–30 | Implement approval guardrail | `03-guardrails.md` | 35% discount is flagged, failing test passes |
| 30–37 | Test tricky inputs and log a failure | `05-test-improve.md` | Clear pass/fail evidence |
| 37–45 | Adapt pricing sheet or instructor-led demo of customization | `04-my-pricing-sheet.md` | Upload renamed example rates; outline schema changes |

**Instructor contingency:** If network/API onboarding takes too long, use one working instructor-configured provider on the projector. Participants can still complete steps 03 and 04 without their own API credentials. Do not distribute a shared API key.

## Honest limitations

- Customer intake tab is a simulation of the customer side, **not an existing website plugin**.
- The app is not a construction-grade quoting platform; rate sheets and calculated totals require verification.
- CSV template assumes two per-square-foot projects and three fixed allowances. Real companies will often need a different pricing schema. Use Prompt 04 to change it rather than forcing your business into these fields.
- The uncompleted AI endpoint responds with HTTP 501. This is intentional; do not fake responses.
- Pricing input from the browser is suitable only for a workshop; production requires server-controlled approved rates and authentication.
- We do not collect payment details, customer PHI, or sensitive business documents during class.

## Run locally for the workshop

```bash
npm start
```

Then open `http://localhost:3000`.

To load environment variables from a `.env` file with Node 20+, use:

```bash
node --env-file=.env server.js
```

Run baseline checks using `npm run check` and `npm test` (these should pass). The optional exercise suite, `npm run test:workshop`, intentionally fails an approval test until Prompt 03.
