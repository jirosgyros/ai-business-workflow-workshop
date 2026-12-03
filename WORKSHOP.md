# One-hour workshop (including Q&A): Vibe coding for business owners

**In the room you get at least 30 minutes of hands-on:** Prompt 00 (see the baseline), Prompt 01 (AI reads notes, in your chat), Prompt 03 (approval guardrail), Prompt 05 (test and improve), then Prompt 04 (your own pricing). No API keys needed. Anything unfinished is take-home. Setup is done before you arrive, see [SETUP.md](SETUP.md).

**What attendees do:** Open a partially built renovation quoting app, copy a series of prompts into their preferred AI coding assistant, review changes, run tests, and adapt the workflow. Not everyone must finish every step.

**What is already built:** Single working web page; manual intake; sample rate card; deterministic estimate calculator; CSV rate card import; draft JSON download; starter tests.

**What attendees build:** A policy guardrail, a repeatable test/improve habit, and an AI step done in their own chat. Optional take-home: a real provider-specific AI interpreter and AI-to-form mapping (these need an API key). Real website form integration, PDF proposals, saved quotes, and fully flexible pricing are **follow-on exercises**, not covertly completed features.

**Bring:** Laptop, Node.js 20+, a browser, and an AI assistant (a chat tab is enough; one that edits project files is better). No API key. Use sample data. No automation SaaS required.

## Full prompt path (take-home pacing)

The table below is the full build. In the one-hour session, work in this order: 00, 01 (chat), 03, 05, then 04.

| Time | Activity | Prompt | Milestone |
|---|---|---|---|
| 0–3 | Run app, meet the scaffold | `00-orientation.md` | Basic estimate works |
| 3–11 | Let your chat AI read the notes and fill the form | `01-interpret-in-chat.md` | Correct fields from a messy request, no keys |
| 11–21 | Implement approval guardrail | `03-guardrails.md` | 35% discount is flagged, failing test passes |
| 21–29 | Test tricky inputs and log a failure | `05-test-improve.md` | Clear pass/fail evidence |
| 29–37 | Adapt pricing sheet or change one rule | `04-my-pricing-sheet.md` | Upload renamed example rates; outline schema changes |
| Take-home | Connect a model and map fields (needs an API key) | `01-connect-model.md`, `02-map-fields.md` | AI suggests editable project fields |

**Instructor contingency:** If the network is slow, show the instructor app on the projector and let attendees follow in their own chat. Never distribute a shared API key.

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
