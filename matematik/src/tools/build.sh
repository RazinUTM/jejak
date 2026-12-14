#!/usr/bin/env bash
# SPDX-License-Identifier: MIT
# Copyright (c) 2026 Ahmad Razin Zainal Abidin and Universiti Teknologi Malaysia
#
# Rebuild JEJAK Matematik from its sources: figures, every chapter page (with its slides and Explorer), the course
# home, then the generator tests. Needs python3 and node; the equation renderer (MathJax) is installed on first use.
#   src/tools/build.sh            build and test the generators
#   src/tools/build.sh --pages    also run the browser checks (needs Playwright and a local server, see README.md)
set -euo pipefail
cd "$(dirname "$0")/.."                                   # matematik/src
[ -d eq/node_modules ] || (cd eq && npm ci --no-audit --no-fund)
(cd figs && for f in figs_*.py; do python3 "$f"; done)
(cd tools && for c in content_*.py; do python3 build_chapter.py "${c%.py}"; done && python3 build_home.py)
node tests/test_generators.js
if [ "${1:-}" = "--pages" ]; then node tests/check_pages.cjs; fi
