# Renovation Quote Lab — a mostly unfinished AI workshop project

**For nontechnical small-business owners: download a partially built application, then use your preferred AI coding assistant to build the missing features with guided prompts.** The application is deliberately NOT finished.

**New attendee? Begin with [`START_HERE.md`](START_HERE.md), which contains a universal prompt for any coding assistant.**

## Start here (3 minutes)

1. Follow [`SETUP.md`](SETUP.md) (or hand [`AGENT_SETUP.md`](AGENT_SETUP.md) to your AI assistant) to install Node.js 20+, Git, and an editor (it also has a paste-in setup prompt for your AI assistant). Then: From the workshop repository page, select **Code → HTTPS** and copy the clone URL. Run `git clone <clone-url>` with that URL, then `cd ai-business-workflow-workshop`. Open the folder in your editor.
2. Open a terminal in this folder and run `npm start`.
3. Visit `http://localhost:3000` in a browser.
4. Copy the content of `prompts/00-orientation.md` into your coding assistant, then follow `WORKSHOP.md`.
5. Run `npm run check` and `npm test` to confirm the starter baseline. Both should pass. Run `npm run test:workshop` to see the intentionally failing approval exercise.

No n8n, Zapier, Docker, local AI model, cloud hosting, API keys, or new platform subscriptions required. The AI step happens in the chat assistant you already use. (Wiring the app to a model API is an optional later exercise.)

## What already works

- Customer or employee input tabs (same estimate engine; not yet linked to a real website).
- Basic bathroom/kitchen renovation form.
- Calculation of a preliminary estimate from a clearly fictional rate card.
- Importing a replacement rate card from a simple **CSV template** via the file picker.
- Downloading a draft estimate as JSON for learning purposes.
- Tests for pricing and CSV import.

## What you build during the workshop

| Prompt | Time | Missing functionality |
|---|---:|---|
| `00-orientation.md` | 3 min | Run starter + inspect what works |
| `01-interpret-in-chat.md` | 8 min | Let your chat AI read messy notes and fill the form (no keys) |
| `02-map-fields.md` | 8 min | Put model output into editable form fields |
| `03-guardrails.md` | 7 min | Enforce human-approval discount policy |
| `05-test-improve.md` | 7 min | Add testing, catch a failure, improve and retest |
| `04-my-pricing-sheet.md` | 8 min | Adapt CSV rate card to your business (begin in class; finish afterward if complex) |

## Make it yours

See [`MAKE-IT-YOURS.md`](MAKE-IT-YOURS.md) for three levels of change, from editing the rate card to adapting the app to your own business.

## Use your own pricing sheet

**Fast classroom path:** Open `data/rate-card-template.csv` in Excel, Google Sheets, or a text editor. Replace sample amounts with your **approved, non-sensitive classroom rates**, save it as CSV, and upload it in the app. To try an upload immediately, use [the alternate fictional rate card](data/rate-card-sample.csv). The initial format is intentionally limited to five named renovation services and two pricing units (`sqft`, `fixed`).

**For your real business:** Most pricing systems need units such as hours, each, linear feet, material costs, markup, taxes, minimums, labor grades, and allowances. **Do not force your real price sheet into the five-row workshop template.** Use `prompts/04-my-pricing-sheet.md` to have your AI coding assistant refactor the catalog, importer, calculator, UI, and tests to suit your own approved rate model. XLSX is not directly supported in the starter; export a clean CSV first.

**Privacy warning:** Never paste confidential rate cards, customer records, API keys, or financial information into a public AI chat. Seek permission before using sensitive information in a model. The prototype currently sends imported rates to its own estimate endpoint; it does **not** send the full rate card to the AI interpretation endpoint.

## Architecture

`Customer/employee notes → [YOU BUILD: LLM extraction] → [YOU BUILD: field mapping] → editable scope → already working calculator → [YOU BUILD: approval guardrail] → draft JSON`

The project uses plain HTML/CSS/JS and a dependency-free Node.js server. It is intentionally not production-ready: no authentication, durable quote storage, published customer form, final PDF, or outbound email.

## Workshop materials

See [the workshop guide](WORKSHOP.md) and [sample intake notes](examples.txt).
