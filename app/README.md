# ⚡ HireMode Studio

The HireMode playbook as a desktop app for **Mac and Windows**. Drag nodes, link them, hit **Run**. Everything stays on your computer.

![HireMode Studio](../assets/studio.png)

## ✨ What you get
- **Bright node canvas:** paper-textured, square nodes with HireMode's own icon set. Inputs → skills (ATS Score, Match, Shortlist…) → results, with live wires while it runs.
- **21 skill nodes** for 🎯 job seekers and 🧲 recruiters, built from the same [`/core`](../core) playbook.
- **7 ready-made flows:** CV Glow-up, Should I Apply?, Interview Ready, Level Up, Hire Fast, Screen & Shortlist, Blank canvas.
- **Connect any engine:** 🏠 Ollama or LM Studio (free, offline, nothing leaves your computer), or ☁️ OpenAI, Gemini, Claude, Groq, OpenRouter, or any server with a `/chat/completions` endpoint. Mix engines per node.
- **Demo engine:** try every flow with sample answers, no setup.
- **Local first:** flows and settings are saved on your computer. API keys are encrypted with your system keychain.
- **Copy or save** any result as a file.

## 📥 Install
Download from [Releases](https://github.com/sanket-manohar/HireMode/releases):

| Computer | File |
|---|---|
| Mac (Apple chip) | `HireMode-Studio-…-arm64.dmg` |
| Mac (Intel) | `HireMode-Studio-…-x64.dmg` |
| Windows | `HireMode-Studio-…-x64.exe` |
| Linux | `HireMode-Studio-…-x86_64.AppImage` |

**First open:** the app is not yet signed, so you'll see a warning once.
- **Mac:** right-click the app → **Open** → **Open**. If it says "damaged", run `xattr -cr "/Applications/HireMode Studio.app"` in Terminal.
- **Windows:** click **More info** → **Run anyway**.

## 🏠 Go fully offline (free)
1. Install [Ollama](https://ollama.com).
2. In a terminal: `ollama pull llama3.2`
3. In Studio: **Engines** → **Ollama** → **Use as default** → **Run**.

## 🛠 Build it yourself
```bash
cd app
npm install
npm run dev        # live app
npm run dist:mac   # .dmg   (on a Mac)
npm run dist:win   # .exe   (on Windows)
```
Pushing a tag like `studio-v1.0.0` builds Mac, Windows and Linux installers on GitHub and attaches them to a release.
