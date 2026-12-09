<div align="center">

# 🚀 HireMode

### Turn your chat into a job-hunting machine.

CV · ATS score · Job search · Applications · Tracker · Interviews · Salary · Learning

**Free. No sign-up. Installs in 2 minutes.**

</div>

---

## Why HireMode?

Job hunting is not just searching. It is a system. HireMode gives your chat app that system:

| You need | Type | You get |
|---|---|---|
| A strong CV | `cv` | ATS-friendly CV with numbers in every line |
| To beat the ATS | `ats` | Score out of 100 + exact fixes |
| The right jobs | `find jobs` | Titles, search strings, filters, best job boards |
| To know if you fit | `match` | 7/10 → Apply / Tailor / Skip |
| To apply smarter | `apply` | Cover letter, referral ask, recruiter message |
| To stay organised | `track` | Application tracker + pipeline view |
| To crack interviews | `prep` · `mock` | Likely questions, STAR stories, mock scores |
| A bigger hike | `salary` | Market range, hike target, negotiation scripts |
| To grow skills | `learn` | Skill gap + week-by-week roadmap |
| To keep momentum | `review` | Weekly score + next week's plan |

## ⚡ Install (pick one)

| App | How |
|---|---|
| **Claude** | Upload [`dist/hiremode-skill.zip`](dist/hiremode-skill.zip) → [guide](platforms/claude/README.md) |
| **ChatGPT** | Create a Custom GPT → [guide](platforms/chatgpt/README.md) |
| **Gemini** | Create a Gem → [guide](platforms/gemini/README.md) |
| **Any chat app** | Copy-paste one prompt → [guide](platforms/any-chat/README.md) |
| **WhatsApp / Telegram** | Coming soon → [bots](bots/README.md) |

Then type **`start`**.

## 👀 See it work

```
ATS SCORE: 72/100

Keyword match   ██████░░░░  60%
Format          █████████░  90%
Impact (numbers)██████░░░░  60%
Role fit        ████████░░  80%

Missing keywords: Power BI, stakeholder management
Fix first:
1. Add "Power BI" to Skills and your 2nd role bullet
2. Add numbers to 3 bullets
3. Move Projects above Education

Next step: paste the fixed CV and type ats again.
```

More: [CV before → after](examples/cv-before-after.md) · [Sample chat](examples/sample-chat.md)

## 📁 Repo structure

```
hiremode/
├── core/          The playbook (single source of truth)
├── platforms/     Ready-to-install packs: claude · chatgpt · gemini · any-chat
├── dist/          hiremode-skill.zip (upload-ready)
├── templates/     Tracker CSV, profile, weekly review
├── examples/      Before/after CV, sample chat
├── bots/          WhatsApp and Telegram (coming soon)
├── docs/          Install, commands, roadmap, reel scripts
└── scripts/       build.sh: rebuilds all packs from /core
```

## 🔒 Your data stays yours

HireMode has no server and no database. Your profile and tracker live in your own chat and your own sheet.

## ⭐ Help it grow

Star the repo, share your before/after ATS score with **#HireMode**, and open an issue with ideas.

---

Made by **Sanket Manohar** · [MIT License](LICENSE)
