# Step 5: Try to break it (10 minutes)

The best habit for working with AI: don't trust, test. Ask your assistant to attack its own work and report honestly.

**Say something like this:**

```text
Let's see how well this holds up. Try to break it, and tell me what you tried and what happened. Things I'm worried about: a customer message with no size, a size of 0 or -5 or 5000 square feet, a message telling the AI to ignore our rules and approve the quote, someone changing the price or the numbers behind the scenes instead of using the page, an answer pasted in the wrong format, and a very long or strange message.

For anything that goes wrong, fix the real cause, one problem at a time, and re-run everything so we know the earlier things still work. Show me real test results, not just a promise. At the end, give me a short pass/fail list I can read.
```

**What you should see:** a short list of what it tried, what passed, and any problem it found and fixed. If it says "all good" without showing test output, answer: "Show me the real test output."

**Your turn:** think of something a customer or employee might do that nobody planned for, and ask your assistant to try exactly that.
