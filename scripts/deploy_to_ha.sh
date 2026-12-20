#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
RAW_TARGET="${1:-${SCHEDULE_STUDIO_HA_TARGET:-}}"
if [[ -z "${RAW_TARGET}" ]]; then
  echo "ERROR: Target path is required." >&2
  echo "Usage: bash scripts/deploy_to_ha.sh /path/to/ha-config/custom_components/schedule_studio" >&2
  echo "       or set SCHEDULE_STUDIO_HA_TARGET=/path/to/ha-config/custom_components/schedule_studio" >&2
  exit 1
fi
# Strip trailing slashes so suffix checks cannot be bypassed
TARGET_DIR="${RAW_TARGET%/}"

# Guardrail 1: Destination MUST end with /custom_components/schedule_studio
case "${TARGET_DIR}" in
  */custom_components/schedule_studio) ;;
  *)
    echo "ERROR: Refusing to deploy to '${TARGET_DIR}'." >&2
    echo "       Target path MUST end with '/custom_components/schedule_studio'." >&2
    echo "       Usage: bash scripts/deploy_to_ha.sh /path/to/ha-config/custom_components/schedule_studio" >&2
    exit 1
    ;;
esac

# Guardrail 2: Never touch anything that looks like an HA config root
for canary in configuration.yaml .HA_VERSION .storage home-assistant_v2.db; do
  if [[ -e "${TARGET_DIR}/${canary}" ]]; then
    echo "ERROR: Refusing to run rsync --delete: '${TARGET_DIR}' contains '${canary}' (looks like an HA config root!)." >&2
    exit 1
  fi
done

# Guardrail 3: Parent custom_components/ directory must already exist (guards against unmounted shares / typos)
PARENT_DIR="$(dirname "${TARGET_DIR}")"
if [[ ! -d "${PARENT_DIR}" ]]; then
  echo "ERROR: Parent directory '${PARENT_DIR}' does not exist (is the HA config share mounted?)." >&2
  exit 1
fi

# Guardrail 4: If manifest.json already exists in target, verify it belongs to schedule_studio
if [[ -f "${TARGET_DIR}/manifest.json" ]] && ! grep -q '"domain": "schedule_studio"' "${TARGET_DIR}/manifest.json"; then
  echo "ERROR: Refusing to overwrite '${TARGET_DIR}': existing manifest.json is not for schedule_studio." >&2
  exit 1
fi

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
