# Make the example yours

The renovation quote is a stand-in. This page shows how to bend it toward your own business, from easiest to biggest change. Use fictional or approved, non-sensitive numbers in class.

## Level 1: change the numbers (no code, 5 minutes)

1. Open `data/rate-card-template.csv` in Excel, Google Sheets, or any text editor. Save a **copy** first.
2. Change only the `label` and `rate` columns. Keep the `key` and `unit` columns exactly as they are:

   ```
   key,label,unit,rate
   bathroom,Bathroom renovation,sqft,175
   kitchen,Kitchen renovation,sqft,155
   demolition,Demolition and disposal,fixed,1200
   plumbing,Plumbing relocation,fixed,2500
   electrical,Electrical allowance,fixed,950
   ```
3. Save as CSV. In the app, use the rate card upload and pick your file.
4. Check the math by hand. With the template above, a 100 sq ft bathroom with demolition and plumbing is `100 x 175 + 1200 + 2500 = 21,200`. If your numbers change, your total should change by exactly what you expect.

Limits at this level: five services, two units (`sqft` and `fixed`).

## Level 2: change a rule (one sentence, 10 minutes)

Pick one rule from your business and write it as a sentence, for example "Any quote over $50,000 needs the owner's approval."

- Today the limit is $35,000. It lives in one place, `POLICY.maxSelfApprovedTotal` in `src/rate-card.js`.
- Finish Prompt 03 first, so the app already flags quotes above the limit.
- Then paste this to your assistant:

```text
Change the self-approved quote limit (POLICY.maxSelfApprovedTotal) in src/rate-card.js from 35000 to [YOUR NUMBER]. Add tests that check just below, exactly at, and just above the new limit, and update any existing tests that assumed the old limit of 35000 (for example the kitchen 250 sq ft example). Run npm test and show me the real output. Change nothing else except those tests.
```

## Level 3: change what is being quoted (take-home)

Your business may not charge per square foot, or may not sell bathrooms and kitchens. The starter is deliberately fixed to the five items above, so this needs code changes: items, units, the calculator, the screen, and tests together.

Use [`prompts/04-my-pricing-sheet.md`](prompts/04-my-pricing-sheet.md). Before you paste it, write down on paper:

1. What do you actually quote? (services or products, up to 5)
2. How is each one priced? (per hour, per item, per square foot, flat fee)
3. Which rule needs a person's approval?
4. What messy information comes in? (emails, calls, forms)

Then tell your assistant these four answers when it asks. Ask for **one change at a time** and a test run after each.

## Make the intake yours

The text the AI reads lives in `examples.txt`. Replace the fictional customers with 5 fake requests that sound like your customers, including one incomplete and one that tries to override the rules. These become your test cases.

## Checklist for any change

- [ ] I changed one thing at a time
- [ ] `npm test` shows real output, not "it should work"
- [ ] No real customer names, prices, or keys are in the project
- [ ] A person still approves before anything goes to a customer
