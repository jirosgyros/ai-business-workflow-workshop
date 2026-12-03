# Renovation Quote Lab — a partly built AI workshop project

**For business owners at any experience level: get a partially built app, then use your AI assistant to finish it and make it your own with guided prompts.** The approval rule is deliberately left for you to build.

**New attendee? Begin with [`START_HERE.md`](START_HERE.md), which contains a universal prompt for any coding assistant.**

## Start here (3 minutes)

1. Follow [`SETUP.md`](SETUP.md) (or hand [`AGENT_SETUP.md`](AGENT_SETUP.md) to your AI assistant) to install Node.js 20+, Git, and an editor (it also has a paste-in setup prompt for your AI assistant). Then run `git clone https://github.com/jirosgyros/ai-business-workflow-workshop.git` and `cd ai-business-workflow-workshop`. Open the folder in your editor.
2. Open a terminal in this folder and run `npm start`.
3. Visit `http://localhost:3000` in a browser.
4. Copy the content of `prompts/00-orientation.md` into your coding assistant, then follow `WORKSHOP.md`.
5. Run `npm run check` and `npm test` to confirm the starter baseline. Both should pass. Run `npm run test:workshop` to see the intentionally failing approval exercise.

No n8n, Zapier, Docker, local AI model, cloud hosting, API keys, or new platform subscriptions required. The AI step happens in the chat assistant you already use. The app never calls an AI service itself.

## What already works

- Customer or employee input tabs (same estimate engine; not yet linked to a real website).
- Basic bathroom/kitchen renovation form.
- Calculation of a preliminary estimate from a clearly fictional rate card.
- Importing a replacement rate card from a simple **CSV template** via the file picker.
- Downloading a draft estimate as JSON for learning purposes.
- Tests for pricing and CSV import.

## What you build during the workshop

**In the room, in this order:**

| Order | Prompt | Time | What you do |
|---:|---|---:|---|
| 1 | `00-orientation.md` | 3 min | Run starter + inspect what works |
| 2 | `01-interpret-in-chat.md` | 8 min | Let your chat AI read messy notes; you fill the form (no keys) |
| 3 | `03-guardrails.md` | 7 min | Quotes over $35,000 need manager approval |
| 4 | `05-test-improve.md` | 7 min | Add testing, catch a failure, improve and retest |
| 5 | `04-my-pricing-sheet.md` | 8 min | Adapt CSV rate card to your business (begin in class; finish afterward if complex) |

**Take-home:** build the whole app from an empty folder with the prompts in [`prompts/from-scratch/`](prompts/from-scratch/README.md).

## Make it yours

See [`MAKE-IT-YOURS.md`](MAKE-IT-YOURS.md) for three levels of change, from editing the rate card to adapting the app to your own business.

## Use your own pricing sheet

**Fast classroom path:** Open `data/rate-card-template.csv` in Excel, Google Sheets, or a text editor. Replace sample amounts with your **approved, non-sensitive classroom rates**, save it as CSV, and upload it in the app. To try an upload immediately, use [the alternate fictional rate card](data/rate-card-sample.csv). The initial format is intentionally limited to five named renovation services and two pricing units (`sqft`, `fixed`).

**For your real business:** Most pricing systems need units such as hours, each, linear feet, material costs, markup, taxes, minimums, labor grades, and allowances. **Do not force your real price sheet into the five-row workshop template.** Use `prompts/04-my-pricing-sheet.md` to have your AI coding assistant refactor the catalog, importer, calculator, UI, and tests to suit your own approved rate model. XLSX is not directly supported in the starter; export a clean CSV first.

**Privacy warning:** Never paste confidential rate cards, customer records, API keys, or financial information into a public AI chat. Seek permission before using sensitive information in a model. Imported rates stay in your browser and go only to this app's own estimate endpoint. The prompt the app copies for your assistant contains only the customer notes, never your rate card.

## Architecture

`Customer/employee notes → your AI assistant reads them (Prompt 01) → you paste its answer, the app fills the form → you review the editable scope → already working calculator → [YOU BUILD: approval guardrail] → draft JSON`

The project uses plain HTML/CSS/JS and a dependency-free Node.js server. It is intentionally not production-ready: no authentication, durable quote storage, published customer form, final PDF, or outbound email.

## Workshop materials

See [the workshop guide](WORKSHOP.md) and [sample intake notes](examples.txt).
