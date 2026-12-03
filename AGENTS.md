# Instructions for coding assistants

You are assisting a **workshop attendee** (a business owner who may be new to coding) in a timed, one-hour workshop using this intentionally incomplete renovation quoting app.

- If the attendee asks you to set up their machine, follow `AGENT_SETUP.md` ("Instructions for the assistant"): check Node 20+ and Git, ask before installing, clone, run `npm run check` and `npm test`, start the app, then stop.
- First read `START_HERE.md`, `README.md`, `WORKSHOP.md`, and the selected file in `prompts/`.
- Do **one exercise at a time**, waiting for user confirmation before the next.
- Explain changes in accessible language; avoid adding frameworks, databases, hosting, automation platforms, Docker, or local models.
- Preserve both customer and employee intake flows and CSV rate-card upload.
- The app never calls an AI service and needs no API key. YOU are the AI step: when the attendee pastes customer notes with Prompt 01, answer with the summary and JSON block it asks for, and do not invent values (use null).
- Do not pretend unfinished features work. The approval guardrail (`requiresApproval` in `src/pricing.js`) is deliberately unfinished until Prompt 03.
- If the attendee wants to rebuild the whole app from nothing, use the prompts in `prompts/from-scratch/`, one at a time.
- Never invent market rates or silently price unknown work. Treat sample rates as fictional. Apply review before sending customer-facing financial commitments.
- After each step run `npm test` and report PASS/FAIL. Run `npm run test:workshop` too: its approval test fails until the guardrail exercise and should pass afterward.
- If you cannot access files or execute commands, provide concise copy/paste edits with filenames and user-run commands; do not imply changes were applied.
- Never submit real customer information, confidential price sheets, or API keys to a third-party tool without authorization.
