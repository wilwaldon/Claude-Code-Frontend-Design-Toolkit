#!/usr/bin/env bash
# Runs one benchmark prompt headlessly in one condition and saves the output and transcript.
# Each run is a real model call and counts against usage.
#
# Usage: bash scripts/benchmark-run.sh <prompt-id> <with|without> <n> [runs-dir]
#   prompt-id  B01 .. B12, as in benchmarks/prompts.md
#   runs-dir   defaults to ../DesignKit-research/runs. It must be outside the repository, so the
#              model cannot read the plugin source, AGENTS.md or the seed answer keys.
# Environment:
#   CLAUDE_BIN     claude executable (default: claude)
#   MODEL          model id (default: claude-opus-5-5)
#   MAX_BUDGET_USD per-run spend cap (default: 6)
#   MAX_MINUTES    wall-clock limit for the model run (default: 40); exit 124 means it was reached
#   PROMPT_APPEND  text added after the prompt, for example a user's answer to a question the skill asks
#   EXTRA_TOOLS    extra allowed tools, comma separated, for example "WebSearch,WebFetch(domain:unsplash.com)"
#                  Both are recorded in the run's meta file. Leave them unset for comparable benchmark runs.
#
# Conditions differ only by --plugin-dir. Both use --setting-sources project so plugins and skills
# enabled in the user's own settings do not leak into either condition. Edits are auto-accepted
# inside the run directory; shell commands that need approval are denied, in both conditions.
set -u

id="${1:?prompt id}"; cond="${2:?with|without}"; n="${3:?run number}"
repo_root="$(cd "$(dirname "$0")/.." && pwd)"
runs="${4:-$repo_root/../DesignKit-research/runs}"
bin="${CLAUDE_BIN:-claude}"
model="${MODEL:-claude-opus-5-5}"
budget="${MAX_BUDGET_USD:-6}"

mkdir -p "$runs"; runs="$(cd "$runs" && pwd)"
case "$runs/" in "$repo_root/"*) echo "runs dir must be outside the repository" >&2; exit 2 ;; esac

# The prompt is the text after "**Prompt:**" in the section for this id.
prompt="$(awk -v id="## $id " 'index($0, id) == 1 { on = 1; next } /^## / { on = 0 } on && /^\*\*Prompt:\*\*/ { sub(/^\*\*Prompt:\*\* */, ""); sub(/ *\(Run in a seeded workspace.*$/, ""); print; exit }' "$repo_root/benchmarks/prompts.md")"
[ -n "$prompt" ] || { echo "no prompt found for $id" >&2; exit 2; }
[ -n "${PROMPT_APPEND:-}" ] && prompt="$prompt $PROMPT_APPEND"

dir="$runs/$id/$cond-$n"
rm -rf "$dir"; mkdir -p "$dir"
seed="$repo_root/benchmarks/seeds/$(echo "$id" | tr 'B' 'b')"
if [ -d "$seed" ]; then
  cp -r "$seed"/. "$dir"/
  rm -f "$dir/ANSWERS.md"
fi

plugin_args=()
if [ "$cond" = "with" ]; then
  p="$repo_root/plugins/designkit"
  case "$(uname -s)" in MINGW*|MSYS*|CYGWIN*) p="$(cygpath -m "$p")" ;; esac
  # --add-dir lets the model read the skill's reference files. The plugin lives outside the run
  # directory here, and a headless session denies reads outside its working directories. An
  # installed plugin does not have this problem. (Added after pilot 2; not yet exercised by a run.)
  plugin_args=(--plugin-dir "$p" --add-dir "$p")
fi

meta="$runs/$id/$cond-$n.meta.txt"
{
  echo "prompt_id=$id"; echo "condition=$cond"; echo "run=$n"; echo "model=$model"
  echo "claude=$("$bin" --version 2>/dev/null)"
  echo "designkit_commit=$(git -C "$repo_root" rev-parse --short HEAD)"
  echo "started=$(date -u +%Y-%m-%dT%H:%M:%SZ)"
  echo "prompt=$prompt"
} >"$meta"

# Both conditions get the same local browser tool (benchmarks/tools/browser-mcp.mjs): screenshots
# and read-only measurement of files in the run directory. Set BROWSER_TOOL=0 to run without it.
tool_args=()
if [ "${BROWSER_TOOL:-1}" = "1" ]; then
  t="$repo_root/benchmarks/tools/browser-mcp.mjs"
  cfg="$runs/$id/$cond-$n.mcp.json"
  case "$(uname -s)" in MINGW*|MSYS*|CYGWIN*) t="$(cygpath -m "$t")"; cfgw="$(cygpath -m "$cfg")" ;; *) cfgw="$cfg" ;; esac
  printf '{"mcpServers":{"browser":{"command":"node","args":["%s"]}}}\n' "$t" >"$cfg"
  tool_args=(--mcp-config "$cfgw" --strict-mcp-config --allowedTools "mcp__browser__browser_screenshot,mcp__browser__browser_evaluate${EXTRA_TOOLS:+,$EXTRA_TOOLS}")
  echo "browser_tool=1" >>"$meta"
  [ -n "${EXTRA_TOOLS:-}" ] && echo "extra_tools=$EXTRA_TOOLS" >>"$meta"
fi

# A run that outlives MAX_MINUTES is stopped. One build on 2026-12-02 sat for two and a half hours
# on a tool call that never answered, with nothing to end it.
limit=()
if command -v timeout >/dev/null 2>&1; then limit=(timeout --kill-after=30 "${MAX_MINUTES:-40}m"); fi

# The harness's own publishing tool is switched off in both conditions. On 2026-12-03 it appeared in
# the account, and a build wrote its page as a fragment for that tool, with no doctype, head or
# viewport, then tried to publish it. The brief asks for a website in files.
cd "$dir" || exit 2
${limit[@]+"${limit[@]}"} "$bin" -p "$prompt" --model "$model" "${plugin_args[@]}" "${tool_args[@]}" \
  --disallowedTools "Artifact" \
  --setting-sources project --permission-mode acceptEdits \
  --output-format stream-json --verbose --no-session-persistence \
  --max-budget-usd "$budget" >"$runs/$id/$cond-$n.transcript.jsonl" 2>"$runs/$id/$cond-$n.stderr.txt"
status=$?
echo "finished=$(date -u +%Y-%m-%dT%H:%M:%SZ)" >>"$meta"
echo "exit=$status" >>"$meta"
echo "$id $cond-$n exit=$status"

# Check a built page against the owner's quality bar (docs/designkit/QUALITY_BAR.md): one pass or
# fail line per target, what the build read, and its photographs side by side. BAR=0 skips it.
if [ "${BAR:-1}" = "1" ] && ls "$dir"/*.html >/dev/null 2>&1; then
  case "$id" in
    T05|B02|H02|H04) kind=dashboard ;;
    T06) kind=news ;;
    T*|S*|H*|B01) kind=marketing ;;
    *) kind="" ;;
  esac
  if [ -n "$kind" ]; then
    (cd "$repo_root" && node benchmarks/bar.mjs "$dir" --type "$kind" \
      --transcript "$runs/$id/$cond-$n.transcript.jsonl" --sheet "$runs/$id/$cond-$n.photos.jpg") \
      >"$runs/$id/$cond-$n.bar.txt" 2>&1
    tail -1 "$runs/$id/$cond-$n.bar.txt"
  fi
fi
