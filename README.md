<div align="center">

<img src="assets/banner.svg" alt="HireMode: turn your chat into a job-hunting machine" width="100%">

<br>

**your CV, job hunt, interviews and salary talks, in one chat. and if you're hiring, we got you too.**

<img src="https://img.shields.io/badge/price-free-12B886?style=for-the-badge&labelColor=1F1B2D" alt="free">
<img src="https://img.shields.io/badge/setup-2_min-FF6A3D?style=for-the-badge&labelColor=1F1B2D" alt="2 min setup">
<img src="https://img.shields.io/badge/sign--up-none-6C47FF?style=for-the-badge&labelColor=1F1B2D" alt="no sign-up">
<img src="https://img.shields.io/badge/license-MIT-E8457C?style=for-the-badge&labelColor=1F1B2D" alt="MIT">

[⚡ Install](#-install-in-2-min) · [🖥 Desktop app](#-hiremode-studio-desktop-app) · [🎯 Seeker commands](#-job-seeker-commands) · [🧲 Recruiter commands](#-recruiter-commands) · [👀 Demo](#-see-it-in-action)

</div>

---

## 💅 what is this?

Job hunting is not "apply and pray". It's a system. HireMode drops that system into the chat app you already use.

- 🎯 **Hunting?** Glow up your CV, beat the ATS, find the right jobs, ace the interview, and ask for the bag.
- 🧲 **Hiring?** Write job posts people actually read, screen CVs fairly, shortlist fast, and close your top pick.

Type a command or just talk. It figures out the rest.

## ⚡ install in 2 min

| your app | do this |
|---|---|
| **Claude** | upload [`hiremode-skill.zip`](dist/hiremode-skill.zip) → [guide](platforms/claude/README.md) |
| **ChatGPT** | make a Custom GPT with 1 file → [guide](platforms/chatgpt/README.md) |
| **Gemini** | make a Gem with 1 file → [guide](platforms/gemini/README.md) |
| **any other chat app** | copy-paste [one prompt](dist/hiremode-playbook.md) → [guide](platforms/any-chat/README.md) |
| **Mac / Windows app** | download HireMode Studio → [guide](app/README.md) |
| **WhatsApp / Telegram** | 🛠 cooking → [bots](bots/README.md) |

then type **`start`** if you're job hunting, or **`hire`** if you're recruiting.

## 🖥 HireMode Studio (desktop app)

drag, link, run. your whole job hunt (or hiring) as a flow, on your own computer.

<img src="assets/studio.png" alt="HireMode Studio" width="100%">

- 🧩 bright node canvas: square nodes, lined wires, custom icons, 21 skills + 7 ready-made flows
- 🏠 runs **fully offline** with Ollama or LM Studio, or plug in any engine with your own key
- 🔒 everything saved locally, keys encrypted
- 💻 Mac + Windows (+ Linux) → [download + guide](app/README.md)

## 🎯 job seeker commands

| type this | you get | vibe |
|---|---|---|
| `start` | 2-min career profile + readiness score | the glow-up begins |
| `cv` | rewritten CV, numbers in every line | resume ate |
| `ats` | CV vs job post score out of 100 + exact fixes | beat the bots |
| `find jobs` | job titles, search strings, filters, best job boards | stop doom-scrolling |
| `match` | should you apply? score + verdict | shoot your shot or skip 🚩 |
| `apply` | cover letter, referral ask, recruiter DM, follow-up | slide in professionally |
| `track` | application tracker + pipeline view | no more "wait did I apply there?" |
| `prep` | likely questions, STAR stories, company intel | walk in prepared |
| `mock` | mock interview, score after every answer | practice > panic |
| `salary` | market range, hike target, negotiation scripts | secure the bag 💰 |
| `learn` | skill gap + week-by-week learning plan | level up |
| `review` | weekly score + next week's plan | keep cooking 🔥 |

## 🧲 recruiter commands

| type this | you get | vibe |
|---|---|---|
| `hire` | 2-min hiring brief + hire-ability check | know who you need |
| `jd` | job post people read to the end | no "rockstar ninja" energy |
| `screen` | one CV scored against the role | fair and fast |
| `shortlist` | many CVs ranked side by side | top 3 in minutes |
| `reach out` | sourcing search strings + candidate DMs | DMs that get replies |
| `kit` | interview questions + scorecard | same bar for everyone |
| `pipeline` | hiring tracker + funnel | nobody gets ghosted |
| `offer` | offer email, closing call, counter-offer plan | close your top pick |
| `reject` | kind, quick rejection message | be the recruiter people rate |

**anytime:** `menu` shows all commands · `mode seeker` / `mode recruiter` switches sides.

## 👀 see it in action

<img src="assets/preview.svg" alt="HireMode chat preview" width="100%">

more: [CV before → after](examples/cv-before-after.md) · [seeker chat](examples/sample-chat.md) · [recruiter chat](examples/recruiter-chat.md)

## 🔒 your data, your business

no server, no database, no tracking. the desktop app can run 100% offline. your profile and trackers live in your chat and your own sheet. [templates here](templates/README.md).

## 📁 what's inside

```
hiremode/
├── core/          the playbook (single source of truth)
│   ├── seeker/      9 job seeker modules
│   └── recruiter/   7 recruiter modules
├── app/           HireMode Studio desktop app (Mac + Windows)
├── platforms/     install packs: claude · chatgpt · gemini · any-chat
├── dist/          ready files: skill zip + one-file playbook
├── templates/     trackers, profile, hiring brief
├── examples/      before/after CV, sample chats
├── assets/        logo, banner, preview
├── bots/          WhatsApp + Telegram (soon)
├── docs/          commands, roadmap, reel scripts
└── scripts/       build.sh rebuilds every pack from /core
```

## ⭐ help it blow up

star the repo, post your before/after ATS score with **#HireMode**, and drop ideas in Issues. W's only.

---

<div align="center">
<img src="assets/logo.svg" width="56" alt="HireMode logo"><br>
made by <b>Sanket Manohar</b> · <a href="LICENSE">MIT</a>
</div>
