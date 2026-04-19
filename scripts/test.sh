#!/bin/bash
set -e

echo "🧪 Running tests..."
npx jest 2>&1 | grep -Ev "(Force exiting Jest|--detectOpenHandles)"
[ "${PIPESTATUS[0]}" -eq 0 ] || exit 1
echo "✅ All tests passed."
