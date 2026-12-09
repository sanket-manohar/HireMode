#!/usr/bin/env bash
# Builds every install pack from /core. Run from anywhere.
set -euo pipefail
cd "$(dirname "$0")/.."

# Skill folder
SKILL=platforms/claude/hiremode
rm -rf "$SKILL" && mkdir -p "$SKILL"
cp platforms/claude/SKILL.template.md "$SKILL/SKILL.md"
cp -r core "$SKILL/modules"
mkdir -p "$SKILL/templates" && cp templates/*.csv templates/profile.md templates/hiring-brief.md templates/weekly-review.md "$SKILL/templates/"

# One-file playbook (knowledge file + one-paste prompt)
mkdir -p dist
OUT=dist/hiremode-playbook.md
{
  echo "Act as HireMode using the rules below. Reply with the welcome message first."
  for f in core/00-hiremode.md core/seeker/*.md core/recruiter/*.md; do echo; echo "---"; echo; cat "$f"; done
} > "$OUT"

# Upload zip
rm -f dist/hiremode-skill.zip
(cd platforms/claude && zip -qrX ../../dist/hiremode-skill.zip hiremode)

echo "Built: $SKILL, $OUT, dist/hiremode-skill.zip"
