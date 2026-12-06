#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TARGET_DIR="${1:-/mnt/homeassistant/custom_components/schedule_studio}"

echo "==> Building Schedule Studio frontend bundle..."
(cd "${REPO_ROOT}/frontend" && npm run typecheck && npm run build)

echo "==> Deploying custom_components/schedule_studio -> ${TARGET_DIR}"
mkdir -p "${TARGET_DIR}"
rsync -rltv --inplace --delete \
  --exclude "__pycache__/" \
  --exclude "*.pyc" \
  "${REPO_ROOT}/custom_components/schedule_studio/" \
  "${TARGET_DIR}/"

echo "==> Done! Remember to restart Home Assistant after Python changes."
