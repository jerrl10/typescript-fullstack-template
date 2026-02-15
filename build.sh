#!/bin/bash
set -e
echo "Building..."
(cd backend && npm ci --no-progress && npm run build)
(cd client  && npm ci --no-progress && npm run build)
