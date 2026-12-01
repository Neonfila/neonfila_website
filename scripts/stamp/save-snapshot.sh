#!/usr/bin/env bash
# Copies today's refreshed Stamp registers into snapshots/YYYY-MM-DD.json on the
# stamp-history branch and pushes it. Run from the repo root after a successful
# refresh. Re-running on the same day overwrites that day's file (commit only on change).
set -euo pipefail

src="public/stamp/data/registers.json"
day=$(node -p "require('./$src').builtAt")
dir=$(mktemp -d)
trap 'git worktree remove --force "$dir" >/dev/null 2>&1 || true' EXIT

git config user.name "github-actions[bot]"
git config user.email "41898282+github-actions[bot]@users.noreply.github.com"

if git fetch -q --depth=1 origin stamp-history 2>/dev/null; then
  git worktree add -q --detach "$dir" FETCH_HEAD
else
  git worktree add -q --detach "$dir"
  (cd "$dir" && git checkout -q --orphan stamp-history && git rm -rfq . )
  printf '%s\n' "# Stamp history" "" \
    "One file per day: the FCCPC, CBN and SEC registers exactly as Stamp read them." \
    "Written automatically by the site's deploy workflow after each successful refresh." > "$dir/README.md"
fi

mkdir -p "$dir/snapshots"
cp "$src" "$dir/snapshots/$day.json"
cd "$dir"
git add -A
if git diff --cached --quiet; then
  echo "Snapshot for $day unchanged"
  exit 0
fi
git commit -qm "stamp: snapshot $day"
git push -q origin HEAD:refs/heads/stamp-history
echo "Saved snapshots/$day.json to stamp-history"
