#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
sha256sum -c MANIFEST.sha256
sha256sum -c CHECKSUMS.sha256
cd 03_reference_solution
node scripts/verify.mjs
