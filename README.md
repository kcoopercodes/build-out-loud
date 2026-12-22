
# Build Out Loud

## Deploying on Railway

This is a Next.js app. Railway/Railpack should deploy from the project root, the folder containing `package.json`.

- **Root Directory:** project root
- **Build Command:** `npm run build`
- **Start Command:** `npm run start`

No `start.sh` file is required. Railpack detects Node apps from a root `package.json` and uses its `start` script for the runtime command.
