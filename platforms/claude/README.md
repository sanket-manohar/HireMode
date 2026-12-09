# Install on Claude (Skill)

**App or website**
1. Download [`hiremode-skill.zip`](../../dist/hiremode-skill.zip).
2. Make sure **Settings → Capabilities → Code execution and file creation** is on.
3. Go to **[Customize → Skills](https://claude.ai/customize/skills)** → **Add** → **Upload** and pick the zip.
4. Type `start` in any chat. Done ✅

**Claude Code**
```bash
git clone https://github.com/sanket-manohar/hiremode
cp -r hiremode/platforms/claude/hiremode ~/.claude/skills/
```
