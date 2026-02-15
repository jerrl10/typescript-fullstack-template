#!/bin/bash
set -e
git fetch origin
git reset --hard "@{u}"
(cd backend && npm run check-config)
bash build.sh
pm2 reload all
