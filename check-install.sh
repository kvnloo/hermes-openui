#!/usr/bin/env bash
set -euo pipefail
export HERMES_HOME="$(mktemp -d "${TMPDIR:-/tmp}/openui-home.XXXXXX")"
repo="$(mktemp -d "${TMPDIR:-/tmp}/openui-package.XXXXXX")"
git -C "$repo" init --quiet --initial-branch=main
cp -R plugin.yaml __init__.py desktop skills docs LICENSE NOTICE.md "$repo/"
git -C "$repo" add -- plugin.yaml __init__.py desktop skills docs LICENSE NOTICE.md
git -C "$repo" -c user.name='OpenUI fixture' -c user.email='fixture@example.invalid' commit --quiet -m 'Local plugin install fixture'
sha=$(git -C "$repo" rev-parse HEAD)
hermes plugins install "file://$repo" --ref "$sha" --no-enable </dev/null
hermes plugins list --plain --no-bundled
printf 'Local fixture commit: %s\n' "$sha"
plugin="$HERMES_HOME/plugins/hermes-openui"
test -f "$plugin/desktop/plugin.js"
cmp desktop/plugin.js "$plugin/desktop/plugin.js"
hermes plugins validate "$plugin" --json | jq -e '{ok, passed:([.checks[] | select(.ok)] | length), total:(.checks | length), warnings}'
