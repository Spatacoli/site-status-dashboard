#!/bin/bash
set -e

echo "🔍 Linting source files..."
npx eslint src/ test/
echo "✅ Lint passed."
