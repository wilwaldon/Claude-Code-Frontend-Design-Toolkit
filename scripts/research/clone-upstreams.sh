#!/usr/bin/env bash
# Clone every upstream in research/sources.txt into a research directory OUTSIDE this repository,
# then write research/upstreams.tsv (repo, commit SHA, commit date, license files found).
#
# Safety: upstream content is untrusted. This script only fetches and checks out files.
# It never runs install scripts, package managers, or hooks, skips submodules and LFS payloads,
# and disables symlink checkout.
#
# Usage: scripts/research/clone-upstreams.sh [research-dir]
#   research-dir defaults to ../DesignKit-research/upstream relative to the repository root.
set -u

repo_root="$(cd "$(dirname "$0")/../.." && pwd)"
dest="${1:-$repo_root/../DesignKit-research/upstream}"
sources="$repo_root/research/sources.txt"
out="$repo_root/research/upstreams.tsv"

mkdir -p "$dest"
dest="$(cd "$dest" && pwd)"
case "$dest/" in
  "$repo_root/"*) echo "research dir must be outside the repository" >&2; exit 2 ;;
esac

export GIT_LFS_SKIP_SMUDGE=1
export GIT_TERMINAL_PROMPT=0
gitc() { git -c core.hooksPath=/dev/null -c core.symlinks=false -c protocol.file.allow=never -c advice.detachedHead=false "$@"; }

clone_one() {
  local repo="$1"; shift
  local dir="$dest/${repo//\//__}"
  if [ ! -d "$dir/.git" ]; then
    if [ "$#" -gt 0 ]; then
      gitc clone --quiet --depth 1 --filter=blob:none --sparse --no-recurse-submodules \
        "https://github.com/$repo.git" "$dir" 2>"$dir.err" || { echo "FAILED"; return; }
      gitc -C "$dir" sparse-checkout set --no-cone '/*' '!/*/' "$@" >/dev/null 2>&1 \
        || gitc -C "$dir" sparse-checkout set "$@" >/dev/null 2>&1
    else
      gitc clone --quiet --depth 1 --no-recurse-submodules \
        "https://github.com/$repo.git" "$dir" 2>"$dir.err" || { echo "FAILED"; return; }
    fi
    rm -f "$dir.err"
  fi
  local sha date lic
  sha="$(git -C "$dir" rev-parse HEAD)"
  date="$(git -C "$dir" log -1 --format=%cs)"
  lic="$(cd "$dir" && git ls-files | grep -iE '(^|/)(licen[sc]e|copying|notice|unlicense)[^/]*$' | grep -v node_modules | head -40 | tr '\n' ';')"
  printf '%s\t%s\t%s\n' "$sha" "$date" "${lic:-NONE}"
}

tmp="$(mktemp -d)"
n=0
while read -r repo paths; do
  case "$repo" in ''|'#'*) continue ;; esac
  n=$((n+1))
  # shellcheck disable=SC2086
  ( printf '%s\t%s\n' "$repo" "$(clone_one "$repo" $paths)" >"$tmp/$(printf '%03d' "$n")" ) &
  if [ $((n % 8)) -eq 0 ]; then wait; fi
done <"$sources"
wait

{
  printf 'repo\tcommit\tcommit_date\tlicense_files\n'
  cat "$tmp"/*
} >"$out"
rm -rf "$tmp"
echo "wrote $out"
grep -c . "$out"
grep FAILED "$out" || true
