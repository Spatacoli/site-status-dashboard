#!/bin/bash
set -e

echo "🔨 Compiling TypeScript..."
npx tsc
echo "✅ Compiled to dist/"
