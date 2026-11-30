#!/usr/bin/env bash
# Installation smoke test. Adds this repository as a local marketplace and installs the plugin into a
# throwaway Claude config directory, so your real configuration and installed plugins are not touched.
# No model calls are made.
#
# Usage: bash scripts/test-install.sh
set -u

repo_root="$(cd "$(dirname "$0")/.." && pwd)"
cd "$repo_root" || exit 2

if ! command -v claude >/dev/null 2>&1; then
  echo "SKIP: claude CLI not found on PATH"; exit 3
fi

sandbox="$repo_root/.tmp/install-test"
rm -rf "$sandbox"; mkdir -p "$sandbox"
export CLAUDE_CONFIG_DIR="$sandbox"
case "$(uname -s)" in MINGW*|MSYS*|CYGWIN*) export CLAUDE_CONFIG_DIR="$(cygpath -w "$sandbox")" ;; esac

fail=0
step() { printf '\n== %s\n' "$1"; }
check() { if "$@"; then echo "ok"; else echo "FAILED: $*"; fail=1; fi; }

echo "claude $(claude --version 2>/dev/null)"

step "validate marketplace manifest"
check claude plugin validate .

step "validate plugin manifest"
check claude plugin validate ./plugins/designkit

step "add local marketplace"
check claude plugin marketplace add ./

step "install designkit@frontend-toolkit"
check claude plugin install designkit@frontend-toolkit

step "plugin is recorded as installed"
# Newer CLIs have `claude plugin list`; older ones only write the install record. Accept either.
listing="$(claude plugin list 2>/dev/null || true)"
record="$(grep -rl '"designkit@frontend-toolkit"' "$sandbox" --include='*.json' 2>/dev/null | head -1)"
if echo "$listing" | grep -q "designkit"; then echo "ok (plugin list)";
elif [ -n "$record" ]; then echo "ok (install record: ${record#$sandbox/})";
else echo "FAILED: designkit not listed and no install record found"; fail=1; fi

step "installed copy contains all skills"
installed="$(find "$sandbox" -type d -path '*designkit*' -name skills 2>/dev/null | head -1)"
if [ -z "$installed" ]; then
  echo "note: no cached copy found (local marketplaces may be referenced in place); checking source"
  installed="$repo_root/plugins/designkit/skills"
fi
count="$(find "$installed" -name SKILL.md | wc -l | tr -d ' ')"
echo "$count SKILL.md files in $installed"
[ "$count" -eq 13 ] || { echo "FAILED: expected 13 skills"; fail=1; }

step "uninstall"
claude plugin uninstall designkit@frontend-toolkit >/dev/null 2>&1 || claude plugin uninstall designkit >/dev/null 2>&1 || echo "note: uninstall command not available or failed (sandbox is discarded anyway)"

rm -rf "$sandbox"
if [ "$fail" -eq 0 ]; then echo; echo "INSTALL TEST PASSED"; else echo; echo "INSTALL TEST FAILED"; fi
exit "$fail"
