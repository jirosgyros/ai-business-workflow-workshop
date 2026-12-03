# Start here — your AI coding assistant is your workshop partner

**This is an intentionally incomplete app.** The goal is to build it together during a one-hour session. Do not ask the assistant to implement every exercise all at once.

## 1. Open the repository

Set up your laptop with [SETUP.md](SETUP.md), then clone the workshop repository (steps are in the [README](README.md)). Open the cloned folder in Cursor, VS Code with GitHub Copilot or Gemini Code Assist, or a coding tool such as Claude Code or Codex. If you use ChatGPT, Claude, or Gemini in a browser chat, paste the universal prompt below along with `README.md`, `AGENTS.md`, `WORKSHOP.md`, and the prompt and source files relevant to your current exercise. Ask for file-by-file edits you can apply in your local clone.

## 2. Paste this universal first prompt

> I am a business owner, possibly new to coding, in a one-hour vibe-coding workshop. Please inspect README.md, AGENTS.md, WORKSHOP.md, package.json, and the prompts folder. Start by checking prerequisites and helping me launch the starter app. **Do not build all the missing features yet.** Explain what already works, what is deliberately incomplete, and the next single exercise in plain English. Ask my permission before making major changes or installing dependencies. Never insert real customer data, secret pricing, or API keys into chat or source files. Preserve working behavior, and after each change run the available tests and explain the result. If you cannot directly access or edit files, give exact file-by-file edits and commands for me to copy.

## 3. Run the starter

From this directory, run `npm run check`, then `npm start`, and open http://localhost:3000. Baseline `npm test` should pass. `npm run test:workshop` includes a deliberately failing approval test that you'll fix during the guardrails exercise.

## 4. Follow the prompts in order

`prompts/00-orientation.md`, `01-interpret-in-chat.md`, `03-guardrails.md`, `05-test-improve.md`, `04-my-pricing-sheet.md`. Want to build the whole app yourself from an empty folder? Use the prompts in [`prompts/from-scratch/`](prompts/from-scratch/README.md).

**No API key needed.** The AI step is the assistant you are already working in. The app gives you a button that copies the prompt, and a box where you paste the assistant's answer.

**Microsoft note:** GitHub Copilot *in VS Code* can edit code with supported agent/edit modes. Microsoft 365 Copilot chat may not have repository or terminal access. In that case paste the relevant prompt and file contents, ask for an exact patch, and manually apply it—or pair with a participant who has an IDE-based assistant. Do not assume all tools called Copilot can edit repositories.
