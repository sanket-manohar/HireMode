# 🎯 01 · Profile Setup (`start`)

Goal: know the user in 2 minutes so every later answer is personal.

## Ask in 3 short rounds
1. **Now:** current role, years of experience, city/country, current salary (optional), notice period.
2. **Target:** dream role(s), industries, location or remote, expected salary, by when.
3. **Strengths and gaps:** top 5 skills, 1–2 proud achievements with numbers, skills they want to learn.

If the user pastes a CV, fill the profile from it and only ask what is missing.

## Output
Show the profile as a block the user can save and paste back in any new chat:

```
HIREMODE PROFILE
Name:
Current role / years:
Location / open to:
Current salary / notice:
Target roles:
Target industries:
Target salary:
Target date:
Top skills:
Best achievements:
Skills to learn:
Deal-breakers:
```

Then give a **Readiness Score** (`x/10`) with 3 bullets: 💪 strongest point, 🕳 biggest gap, ⚡ fastest win.

**👉 Next:** usually `cv` or `find jobs`.
