# Setup: get your laptop ready (about 15 minutes)

Do this **before** the workshop. Three ways to do it, pick one:

1. **Hand it to your AI assistant.** Open [AGENT_SETUP.md](AGENT_SETUP.md) and follow the "Hand it to your assistant" box at the top. This is the easiest path if you already use Claude Code, Cursor, or GitHub Copilot in an editor.
2. **Do it yourself** with the steps below.
3. **Can't install anything** (locked-down work laptop)? Skip setup, pair with a neighbor, and follow along. You will still learn the method.

---

## Where to download (official sources only)

Type these addresses yourself or click them from this page. Do not search for them.

| Item | Official address | Notes |
|---|---|---|
| Node.js (get **LTS**, version 20 or newer) | https://nodejs.org/en/download | Runs the app |
| Git | https://git-scm.com/downloads | Copies the project to your laptop. Optional, you can download a ZIP instead |
| VS Code | https://code.visualstudio.com/download | A free editor. Cursor (https://cursor.com/downloads) also works |
| Claude Code (optional assistant) | https://docs.claude.com/en/docs/claude-code/overview | Follow the install steps on that page |
| GitHub Copilot in VS Code (optional) | https://code.visualstudio.com/docs/copilot/overview | Needs a Copilot plan |

You do **not** need Docker, n8n, Zapier, a database, a cloud account, or any paid add-on.

## Where NOT to download

- **Search-engine ads and "download" sites.** The top result for "download node" is sometimes an ad for a fake installer. Use the addresses above.
- **Lookalike addresses** such as `node-js.org`, `nodejs-download.com`, or `git-download.net`. The real ones are exactly `nodejs.org` and `git-scm.com`.
- **Software aggregators** (Softonic, CNET Download, FileHippo and similar).
- **Anyone who sends you an installer, a ZIP, or a "helper app" by email, text, or chat**, including a link that claims to be from this workshop. The only workshop source is the repo address below.
- **Copy-paste install commands from random pages** (anything that pipes a download straight into a shell). Only run commands from this repo, from the official pages above, or from your assistant after you understand what they do.
- **Extra packages.** This project needs nothing beyond Node.js. Never run `npm install <something>` unless you were told to and know why. `npm install` with no package name is not needed here.
- **Your real keys, customer data, or real price sheet.** Never paste them into chat, a prompt, or a file in this project.

The correct project address, and the only one:

`https://github.com/jirosgyros/ai-business-workflow-workshop`

## Steps

1. Install Node.js (LTS) and, if you want it, Git, from the table above. Accept the default options.
2. **Close and reopen your terminal or editor** so it can find the new tools. This fixes most "command not found" errors.
3. Open a terminal:
   - **Windows:** press the Windows key, type `Command Prompt`, press Enter. (Command Prompt avoids a PowerShell permission message some laptops show.)
   - **Mac:** press Cmd + Space, type `Terminal`, press Enter.
4. Check the install. Run these two lines. `node` must show `v20` or higher:
   ```
   node --version
   git --version
   ```
5. Get the project. With Git:
   ```
   git clone https://github.com/jirosgyros/ai-business-workflow-workshop.git
   cd ai-business-workflow-workshop
   ```
   Without Git: open the repo page, choose **Code, Download ZIP**, unzip it, and open a terminal inside the folder that contains `package.json`.
6. Check the setup, then start the app:
   ```
   npm run check
   npm start
   ```
   `npm run check` should print "Baseline tests: PASS".
7. Open http://localhost:3000 in your browser. Enter a bathroom with 100 square feet and calculate a quote. Stop the app with `Ctrl+C`.

If steps 6 and 7 work, you are ready. You do not need an API key. The AI part happens in the chat assistant you already use.

## If something goes wrong

| What you see | Fix |
|---|---|
| `node` or `git` is not recognized or command not found | Close and reopen the terminal. Still failing: restart the laptop, or reinstall and keep the default options |
| `running scripts is disabled on this system` (PowerShell) | Use Command Prompt instead (step 3) |
| `Node: v18...` or `NEEDS VERSION 20+` | Install the current LTS from nodejs.org |
| `Port 3000 is in use` or `EADDRINUSE` | Close any other copy of the app, or run `set PORT=3001 && npm start` (Windows Command Prompt) or `PORT=3001 npm start` (Mac) and open port 3001 |
| `git clone` says repository not found | Check the address character by character. If it is still wrong, download the ZIP |
| Corporate laptop blocks installs | Ask IT for Node.js LTS, or pair with a neighbor |
| `npm run test:workshop` shows 1 failure | Expected until Prompt 03. That test is the guardrail exercise. `npm test` should always pass |

Still stuck? Do not keep trying random fixes from the internet. Raise your hand at the workshop, or paste the exact error into your assistant and ask for one safe fix at a time.

## Privacy

Use fictional customers and fictional prices in class. Never paste real customer details, your real price sheet, or any passwords or keys into chat.
