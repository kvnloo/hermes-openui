#!/usr/bin/env bash
set -euo pipefail
mkdir -p vendor
checkout() {
  local name=$1 sha=$2
  if [[ ! -d "vendor/$name/.git" ]]; then
    git clone --no-checkout --filter=blob:none "https://github.com/kvnloo/$name.git" "vendor/$name"
  fi
  git -C "vendor/$name" checkout --detach "$sha"
}
checkout glide 0ca262c6687aa6843f2d3fa28c5d7cb912a31b4e
checkout ephemeral-ui fa96821bc730c953b2e5af6a986e926193b2b853
