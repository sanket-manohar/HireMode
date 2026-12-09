// Engine presets. Every engine speaks the common /chat/completions format.
export const PRESETS = [
  { type: 'demo', name: 'Demo (no setup)', baseUrl: '', model: 'demo', local: true, note: 'Sample answers so you can try flows instantly.' },
  { type: 'ollama', name: 'Ollama', baseUrl: 'http://localhost:11434/v1', model: 'llama3.2', local: true, note: 'Free and offline. Install Ollama, then run: ollama pull llama3.2' },
  { type: 'lmstudio', name: 'LM Studio', baseUrl: 'http://localhost:1234/v1', model: '', local: true, note: 'Free and offline. Start the local server in LM Studio.' },
  { type: 'openai', name: 'OpenAI', baseUrl: 'https://api.openai.com/v1', model: 'gpt-4o-mini', note: 'Needs your API key.' },
  { type: 'gemini', name: 'Gemini', baseUrl: 'https://generativelanguage.googleapis.com/v1beta/openai', model: 'gemini-2.5-flash', note: 'Needs your Gemini API key.' },
  { type: 'claude', name: 'Claude', baseUrl: 'https://api.anthropic.com/v1', model: 'claude-sonnet-5-5', note: 'Needs your API key.' },
  { type: 'groq', name: 'Groq', baseUrl: 'https://api.groq.com/openai/v1', model: 'llama-3.3-70b-versatile', note: 'Fast, has a free tier. Needs your API key.' },
  { type: 'openrouter', name: 'OpenRouter', baseUrl: 'https://openrouter.ai/api/v1', model: 'openrouter/auto', note: 'One key, many engines.' },
  { type: 'custom', name: 'Custom', baseUrl: 'http://localhost:8000/v1', model: '', note: 'Any server with a /chat/completions endpoint.' },
];

export const newEngine = (preset) => ({ id: crypto.randomUUID(), apiKey: '', ...preset });
export const DEFAULT_ENGINES = [newEngine(PRESETS[0]), newEngine(PRESETS[1])];

// Demo engine: streams a sample answer shaped like the real module output.
const SAMPLES = {
  ats: "## 🎯 ATS SCORE: 72/100\n\n```\nKeyword match   ██████░░░░  60%\nFormat          █████████░  90%\nImpact          ██████░░░░  60%\nRole fit        ████████░░  80%\n```\n\n**Missing keywords:** Power BI, stakeholder management\n\n**Fix first**\n1. Add Power BI to Skills and your 2nd role\n2. Put numbers in 3 bullets\n3. Move Projects above Education\n\n👉 Next: run CV Glow-up with these fixes. lowkey 85+ incoming",
  cv: "## ✨ CV Glow-up\n\n```\n- Built 6 Power BI dashboards used weekly by 4 regional managers\n- Cleaned 2M+ records in SQL, cutting report errors by 35%\n- Automated a monthly Excel report, saving 10 hours a month\n```\n\n**What I changed:** action verbs, real numbers, job-post keywords.\n\n👉 Next: run ATS Score again.",
  match: "## 🎯 MATCH: 8/10 — shoot your shot ✅\n\n- ✓ You have: SQL, dashboards, 3 yrs\n- ✗ Missing: Python (nice to have)\n- ⚠ Watch out: night shifts mentioned\n\n👉 Next: send a referral ask today.",
  shortlist: "## 🧲 SHORTLIST · Data Analyst\n\n| Rank | Name | Fit | Standout | Verdict |\n|---|---|---|---|---|\n| 1 | Rahul S. | 9/10 | Power BI at scale | call ✅ |\n| 2 | Ananya K. | 8/10 | A/B testing | call ✅ |\n| 3 | Imran P. | 6/10 | Excel automation | maybe 🤔 |\n\n👉 Next: build the Interview Kit.",
};
export async function* demoStream(cmd) {
  const text = SAMPLES[cmd] || `## ⚡ ${cmd}\n\nThis is a **demo answer**. Connect a real engine in **Engines** (Ollama runs free and offline) to get answers built from your own inputs.\n\n👉 Next: open Engines and pick one.`;
  for (const chunk of text.match(/.{1,6}/gs)) { await new Promise((r) => setTimeout(r, 18)); yield chunk; }
}
