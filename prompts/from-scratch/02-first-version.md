# Step 2: Get something on screen (15 minutes)

Ask for a first version you can click, not the whole thing. Describe what you want to see and do.

**Say something like this:**

```text
Go ahead with the first version. I want something I can open in my browser and click around in.

On the left, a place to type the customer's name and paste their message. On the right, the project details: a choice of bathroom or kitchen, the size in square feet, and tick boxes for demolition, plumbing and electrical work. Under that, a "Calculate" button that works out the price from our pricing sheet and shows each line and the total, in dollars, with a clear note that it's only a preliminary estimate.

The price math has to be exact and repeatable, so make it plain code with tests, not guesswork. If the size is missing, zero, negative or over 2,000 square feet, show a clear message instead of a price.

When you're done, run the tests, tell me how to open it, and tell me honestly what works.
```

**What you should be able to do:** open the page (the assistant tells you the address: http://localhost:3000). Try:

- Bathroom, 100 sq ft, demolition and plumbing ticked: **$21,200**
- Kitchen, 175 sq ft, only electrical ticked: **$28,075**
- Clear the size and calculate: you get a message, not a price.

**If it's not right,** say what you see: "The total shows $20,000 but I ticked demolition and plumbing, and I'd expect $21,200." Don't worry about the look yet.
