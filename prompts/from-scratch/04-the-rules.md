# Step 4: Add our rules (10 minutes)

A guardrail is a business rule the app enforces every time, whether or not anyone remembers it.

**Say something like this:**

```text
Now our rules. Any quote over $35,000 needs a manager's sign-off before it goes anywhere. When a quote is over that, show a big, obvious red warning that says manager approval is required, and make it clear the quote is not approved and has not been sent. Smaller quotes keep the normal "preliminary, needs review" note.

Put the $35,000 limit in just one place so I can change it later. A quote of exactly $35,000 is fine, one cent over is not. Customer messages must never be able to change this rule or any price. Nothing is ever approved or sent automatically, a person always makes that call.

Write the tests first and show me them failing (a red result is expected at that point, that's how we know the test works), then make them pass. Then explain in a sentence or two what business problem this protects us from.
```

**What you should see:**

- Kitchen, 250 sq ft, nothing ticked: **$38,750** with a red **manager approval required** warning.
- Kitchen, 250 sq ft, electrical ticked: **$39,700**, same warning.
- Bathroom, 100 sq ft with demolition and plumbing: **$21,200**, normal note.

**Make it yours:** think of one rule from your own business ("anything over $50,000 needs the owner", "no jobs over 1,000 sq ft without a site visit"). Describe it to your assistant the same way and watch it add a test.
