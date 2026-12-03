# Workshop-day quickstart

## Before the session

- Bring a laptop with Node.js 20+ and an editor. Install links and a paste-in AI setup prompt are in [SETUP.md](SETUP.md). Confirm access to your preferred AI assistant. ChatGPT, Claude, or Gemini in a browser is fine if you can apply edits in your editor. Cursor and GitHub Copilot in an editor can work directly with the project.
- If the organizer gives you GitHub access, clone the starter using its Code menu. If the organizer sends a starter ZIP, unzip it instead. Open the folder containing `package.json`.
- In that folder, run `npm run check`, then `npm start`. Open http://localhost:3000 and calculate a quote with the sample inputs. Stop the server with Ctrl+C. No API key is needed: your assistant is the AI.

## In the room

Work in this order (same as `WORKSHOP.md`): Prompt 00, 01, 03, 05, then 04. The steps below are the Prompt 03 part, the one rule you build yourself.

## Build one business rule

1. Open [Prompt 03](prompts/03-guardrails.md) and use it with your assistant. If you are using browser chat, supply the relevant source files and ask for edits you can apply in your editor.
2. Make any quote over $35,000 trigger **Manager approval required**. The initial failing test is the starting point.
3. Run `npm test` and `npm run test:workshop`. Restart the app if you edited server code. Check a 100 sq ft bathroom ($21,200, no flag) and a 250 sq ft kitchen ($39,700, flagged).
4. Pick one rule from your own business and write it as a sentence, such as “Any quote over $50,000 requires the owner’s approval.” If time allows, update the policy and the tests together.

## Observe or extend

If you are following along without setup, predict what should happen for a $21,200 quote and a $39,700 quote, then compare with the presenter’s results. Write down which step in your own workflow needs AI, which step follows fixed rules, and where a person should review the result.

If you have extra time, upload the [fictional sample pricing sheet](data/rate-card-sample.csv) or try [Prompt 01](prompts/01-interpret-in-chat.md): paste a fake request into your chat and enter what it returns. Use fictional notes and pricing throughout.
