# Step 1: Tell it the idea (10 minutes)

Start with the big picture, like you would explain the job to a new hire. Don't write a spec. Say what you want, who uses it, how it should look and how it should flow. Then ask it to **plan first**.

**Say something like this:**

```text
I run a small renovation business and I want to build a local app, just for me and my staff, that helps us turn a customer's message into a quote.

Here's how I picture it working: a customer sends us a message like the ones in customer-requests.txt. The app should help me read it and work out what they want (bathroom or kitchen, how big, and whether it needs demolition, plumbing or electrical work). Then it checks that against our pricing sheet, pricing-sheet.csv, and proposes a quote. Before anyone treats that quote as ready, it gets checked against our rules, like quotes over a certain size needing a manager's sign-off.

I want it to feel clean and modern, teal and navy, with two sides: the customer's request on the left, and the details and quote on the right. I'd like to check and correct everything the AI figured out before it prices anything, because I'm the one who is responsible for the quote.

I'm not a developer, so keep it simple and explain things in plain English. Don't build anything yet. First tell me your plan in a few lines and ask me anything you need to know.
```

**What should happen:** the assistant replies with a short plan and a handful of questions (who uses it, what technology, where the AI comes in, what the rules are...). It should **not** start writing code yet.

**Your move:** answer its questions using the [cheat sheet in the README](README.md#when-the-assistant-asks-you-questions). Then, so it remembers the ground rules for the whole project, say:

```text
Great plan. Before we start, please write down the ground rules we just agreed on in a file called AGENTS.md so you remember them for the rest of the project: keep it simple with no extra installs, it runs only on this computer, the AI is you so there are no API keys, we only use fake customers and fake prices, a person always reviews, and nothing is ever approved or sent automatically. Also keep a short plain-English summary of the plan in that file.
```

**You should see:** a short `AGENTS.md` in your folder that matches what you agreed. If it's missing a rule you care about, tell it to add it.
