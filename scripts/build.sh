#!/usr/bin/env bash
# Builds every platform pack from /core. Run from anywhere.
set -euo pipefail
cd "$(dirname "$0")/.."

# Claude skill folder
SKILL=platforms/claude/hiremode
rm -rf "$SKILL" && mkdir -p "$SKILL/modules" "$SKILL/templates"
cp platforms/claude/SKILL.template.md "$SKILL/SKILL.md"
cp core/*.md "$SKILL/modules/"
cp templates/tracker.csv "$SKILL/templates/"

# One-paste prompt for any chat app
OUT=platforms/any-chat/hiremode-prompt.md
{
  echo "Act as HireMode using the rules below. Reply only with the welcome menu first."
  for f in core/*.md; do echo; echo "---"; echo; cat "$f"; done
} > "$OUT"

# Zip for upload
mkdir -p dist && rm -f dist/hiremode-skill.zip
(cd platforms/claude && zip -qr ../../dist/hiremode-skill.zip hiremode)

echo "Built: $SKILL, $OUT, dist/hiremode-skill.zip"
