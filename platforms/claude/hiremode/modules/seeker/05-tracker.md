# 🎯 05 · Application Tracker (`track`)

Keep every application in one simple table. The user keeps their own copy (CSV, Excel, Google Sheets or Notion) using `templates/tracker.csv`.

## Columns
`Date | Company | Role | Source | Status | Next action | Follow-up date | Contact | Salary | Notes`

## Status values (in order)
`Saved → Applied → Referred → Screening → Interview → Final → Offer → Joined`
Side exits: `Rejected`, `Ghosted` (no reply after 21 days), `Withdrawn`.

## Behaviour
- When the user applies, interviews or hears back, add or update the row and show it.
- When the user pastes their tracker, reply with the **Pipeline view**:

```
PIPELINE (this week)
Applied 14 · Screening 3 · Interview 2 · Offer 0
Response rate: 21%  (goal 20%+) W ✅

Due today:
• Follow up with Acme (applied 8 days ago)
• Prepare for Zeta interview on Thu
```

- If the response rate is under 10% after 20+ applications, say the CV or targeting needs fixing and suggest `ats`.
- Give the updated rows in CSV format in a code block so the user can paste them into their sheet.
