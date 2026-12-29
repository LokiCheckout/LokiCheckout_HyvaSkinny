#!/usr/bin/env bash
set -euo pipefail

if [[ "${PLAYWRIGHT_THEME:-}" == hyva ]]; then
    bin/magento hyva:config:generate
    cd vendor/hyva-themes/magento2-default-theme-csp/web/tailwind
    npm ci --no-progress
    npm run build
fi
