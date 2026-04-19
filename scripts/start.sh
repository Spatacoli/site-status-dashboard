#!/bin/bash

PORT=${PORT:-3000}
echo "🚀 Starting dashboard at http://localhost:$PORT"
PORT=$PORT node dist/server.js
