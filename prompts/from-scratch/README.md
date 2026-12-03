# Build the whole app, starting from nothing

You will build a small quoting app for a renovation business **by talking to your AI coding assistant in plain English**, the way you would brief a new employee. You never write code. You say what you want, look at what you get, and say what to change.

**The app you will end up with:** a customer sends a message. The app helps you read it, work out what they want, check it against your pricing sheet, and propose a quote. The quote is then checked against your rules (for example, "anything over $35,000 needs a manager") before anyone treats it as ready. Everything runs only on your computer.

It takes about 90 minutes. It is the take-home version of the workshop.

## Before you start (5 minutes)

1. Install **Node.js** (the "LTS" download from https://nodejs.org). Your assistant needs it to run the app.
2. Make an empty folder called `my-quote-lab`.
3. Copy the two files from [`starter-files/`](starter-files/) into it: `pricing-sheet.csv` (our fake price list) and `customer-requests.txt` (fake customers to practice on).
4. Open `my-quote-lab` in your AI coding assistant (Claude Code, Cursor, VS Code with Copilot, Codex...).

## How to use these steps

Each step has a box with something to **say to your assistant**. Say it in your own words if you like. These are examples of how a person would ask, not magic words. Then:

- **Read its reply.** Good assistants will ask you questions or show a plan first. That is a good sign. Use the [answers cheat sheet](#when-the-assistant-asks-you-questions) below.
- **Try what it built.** Every step says what you should be able to see and do.
- **Not right? Say so, in plain words.** "The warning is too small." "That total looks wrong, a 100 sq ft bathroom with demolition and plumbing should be $21,200." You are the boss and the final check.

| Step | You say | You end up with |
|---:|---|---|
| 1 | [The idea](01-the-idea.md) | A plan you agreed to |
| 2 | [First version](02-first-version.md) | A page where you enter a job and get a priced quote |
| 3 | [Let the AI read the message](03-let-the-ai-read-the-message.md) | Customer message in, project details filled in |
| 4 | [The rules](04-the-rules.md) | Big quotes flagged for a manager |
| 5 | [Try to break it](05-try-to-break-it.md) | Proof it holds up |
| 6 | [Use our own pricing sheet](06-use-our-own-pricing-sheet.md) | Upload a sheet from Excel or Google Sheets |
| 7 | [Make it ready to show](07-make-it-ready-to-show.md) | A printable estimate, a good look, and a how-to-run guide |

## When the assistant asks you questions

It will. Here is what to answer, so everyone ends up with the same app:

| It asks | You answer |
|---|---|
| Who uses it? Customer-facing? | Only me and my staff, on my own computer. Not a public website. |
| What technology? | Keep it as simple as possible. Nothing to install apart from Node.js. No frameworks, no database, no accounts. |
| Which AI service should it call? Do you have an API key? | None. **You** (the assistant) are the AI. I'll paste the customer's message to you. The app must not call any AI service or ask for keys. |
| Which services do you quote? | Bathrooms and kitchens only. |
| Where do prices come from? | `pricing-sheet.csv`. Bathroom and kitchen are per square foot. Demolition, plumbing and electrical are flat fees. |
| What are the rules? | Never guess a measurement. If something is missing, say so and ask. A quote over $35,000 needs manager approval. Nothing is ever approved or sent automatically. A person reviews every quote. |
| Discounts? | No discounts in this app. |
| Saving quotes, emailing, logins? | No. Not now. |
| How should it look? | Clean and modern, teal and navy, two columns (customer's request on the left, quote on the right), easy for a non-technical person. |
| Can I use real customer names and prices? | No. Fake data only. |
| What counts as a silly size? | Zero, negative, or over 2,000 square feet. |
| Does "remove the old tub and tile" count as demolition? | Yes. Tick demolition when the customer asks for anything to be removed or torn out. |
| Rounding, tax? | Round to the nearest cent. No tax in this app. |
| What should the AI's answer look like? | You decide. Just make the request the app copies and the answer box agree with each other. |
| Should uploaded prices be saved when the app restarts? | No. They only last until I close the app. |
| Which address? | http://localhost:3000 |

## The finished app should give these answers

Use them to check your build. They use the sample `pricing-sheet.csv`.

| Try this | Total | What should happen |
|---|---:|---|
| Bathroom, 100 sq ft, with demolition and plumbing | $21,200 | Normal preliminary quote |
| Kitchen, 175 sq ft, with electrical only | $28,075 | Normal preliminary quote |
| Kitchen, 250 sq ft, nothing ticked | $38,750 | Red "manager approval required" warning |
| Kitchen, 250 sq ft, with electrical | $39,700 | Red "manager approval required" warning |
| Bathroom, 100 sq ft, nothing ticked, with the sheet's bathroom rate changed to $200 and re-uploaded | $20,000 | Normal preliminary quote |

If a number is off, tell your assistant exactly that: "A 100 sq ft bathroom with demolition and plumbing should be $21,200 but I get something else. Find out why and fix it."

## If it goes off track

- **It tries to build everything at once:** "Slow down. Just do this step. We'll do the rest after."
- **It wants to install lots of things:** "Keep it simpler. No frameworks or extra packages."
- **It says it works but you cannot tell:** "Run the tests and the app now and show me the real results."
- **Something broke:** "That used to work. Run all the tests, find what broke, and fix just that."
- **You are not sure what it did:** "Explain that in plain English, like I'm new to this."
