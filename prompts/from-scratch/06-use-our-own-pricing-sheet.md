# Step 6: Use our own pricing sheet (15 minutes)

Prices shouldn't be buried in the app. They live in a spreadsheet you control.

**Say something like this:**

```text
I want to load our own pricing sheet instead of the built-in one. Add a way to upload a spreadsheet saved as CSV (from Excel or Google Sheets) in the app, using the same layout as pricing-sheet.csv. Keep the sample prices as the default until I upload one.

Spreadsheets are messy, so be forgiving where it's safe (things like a dollar sign, a comma in a number like "2,500", capital letters, extra empty columns, the invisible marker Excel adds). But if the file is really wrong (a missing row, an extra row we don't know, an extra column with something in it, a negative price, semicolons instead of commas), say clearly in plain English what to fix. Don't guess. The prices I upload should stay on my computer and never go to any AI.

Add tests, and show me they pass. Then tell me how to export a sheet from Excel or Google Sheets so it works.
```

**What you should see:**

- Open `pricing-sheet.csv` in Excel or Google Sheets, change the bathroom rate from 175 to **200**, export as CSV, upload it. Bathroom, 100 sq ft, nothing ticked: **$20,000**.
- Upload a file with a sixth row, or one separated by semicolons. You get a clear message saying what to fix, and the app keeps using the previous prices.

**Real business next:** your own prices rarely fit five rows. Ask your assistant: "Our pricing is different from this sheet. Ask me about it, then suggest the smallest change that supports it."
