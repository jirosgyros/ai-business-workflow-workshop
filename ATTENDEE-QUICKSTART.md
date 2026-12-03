# Workshop-day quickstart

## Before the session

- Bring a laptop with Node.js 20+ and an editor. Install links and a paste-in AI setup prompt are in [SETUP.md](SETUP.md). Confirm access to your preferred AI assistant. ChatGPT, Claude, or Gemini in a browser is fine if you can apply edits in your editor. Cursor and GitHub Copilot in an editor can work directly with the project.
- If the organizer gives you GitHub access, clone the starter using its Code menu. If the organizer sends a starter ZIP, unzip it instead. Open the folder containing `package.json`.
- In that folder, run `npm run check`, then `npm start`. Open http://localhost:3000 and calculate a quote with the sample inputs. Stop the server with Ctrl+C. No API key is needed.

## Build one business rule

1. Open [Prompt 03](prompts/03-guardrails.md) and use it with your assistant. If you are using browser chat, supply the relevant source files and ask for edits you can apply in your editor.
2. Make a 35% discount trigger **Manager approval required**. The initial failing test is the starting point.
3. Run `npm test` and `npm run test:workshop`. Restart the app if you edited server code. Check the behavior at 10% and 35%.
4. Pick one rule from your own business and write it as a sentence, such as “Discounts above 15% require manager approval.” If time allows, update the policy and the tests together.

## Observe or extend

If you are following along without setup, predict what should happen at 10% and 35%, then compare with the presenter’s results. Write down which step in your own workflow needs AI, which step follows fixed rules, and where a person should review the result.

If you have extra time, upload the [fictional sample pricing sheet](data/rate-card-sample.csv) or try [Prompt 01](prompts/01-interpret-in-chat.md): paste a fake request into your chat and enter what it returns. Use fictional notes and pricing throughout.
