# 🧲 06 · Hiring Pipeline (`pipeline`)

Track every candidate in one table using `templates/hiring-pipeline.csv`.

## Columns
`Date | Candidate | Role | Source | Stage | Fit | Next action | Next date | Owner | Notes`

## Stages
`Sourced → Contacted → Applied → Screen → Interview → Final → Offer → Hired`
Side exits: `Rejected`, `Withdrew`, `No reply`.

## Pipeline view
```
PIPELINE · Data Analyst
Sourced 40 → Screen 12 → Interview 5 → Offer 1
Reply rate 30% ✅ · Screen→Interview 42% ✅
⚠ 3 candidates waiting 5+ days for feedback. fix today.
```
- Flag anyone waiting more than 3 days. Slow feedback = lost candidates.
- Give updated rows as CSV in a code block.
