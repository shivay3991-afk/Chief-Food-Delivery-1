# CoRide Kitchen — Local Setup Guide

## Step 1: Install Required Tools

Before anything else, install these on your computer:

| Tool | Download Link | Why you need it |
|------|--------------|-----------------|
| **Node.js v20+** | https://nodejs.org | JavaScript runtime |
| **pnpm** | https://pnpm.io/installation | Package manager (replaces npm) |
| **VS Code** | https://code.visualstudio.com | Code editor |
| **Expo Go** (phone) | App Store / Play Store | Preview the mobile app on your phone |

After installing Node.js, install pnpm by running in your terminal:
```bash
npm install -g pnpm
```

---

## Step 2: Extract & Open the Project

1. Download and unzip the project ZIP file
2. Open VS Code
3. Go to **File → Open Folder** and select the unzipped folder
4. Open the VS Code terminal: **Terminal → New Terminal**

---

## Step 3: Install Dependencies

In the VS Code terminal, run:
```bash
pnpm install
```
This installs everything the project needs. Run it once, or again whenever you add new packages.

---

## Step 4: Set Up Environment Variables

Create a file called `.env` in the project root with the following:
```env
DATABASE_URL=postgres://your_user:your_password@localhost:5432/your_db
NODE_ENV=development
```

> If you don't have PostgreSQL, you can skip `DATABASE_URL` for now — the Chef App uses mock data and will still run without a real database.

---

## Step 5: Run the Chef App (Mobile)

Open **3 separate terminals** in VS Code (click the `+` button in the terminal panel):

### Terminal 1 — API Server
```bash
PORT=8080 pnpm --filter @workspace/api-server run dev
```
You should see: `Server listening on port 8080`

### Terminal 2 — Chef App
```bash
PORT=26022 pnpm --filter @workspace/chef-app run dev
```
You should see a **QR code** appear in the terminal.

### Terminal 3 — (Optional) Canvas / Component Preview
```bash
PORT=8081 BASE_PATH=/__mockup pnpm --filter @workspace/mockup-sandbox run dev
```
Open http://localhost:8081/__mockup in your browser to see it.

---

## Step 6: View the App

You have 3 options to see the Chef App:

### Option A — On your Phone (Best experience)
1. Install **Expo Go** from the App Store or Play Store
2. Make sure your phone is on the **same Wi-Fi** as your computer
3. In Terminal 2, you'll see a QR code — scan it with:
   - **iPhone**: use the default Camera app
   - **Android**: use the Expo Go app directly

### Option B — In your Browser
After running Terminal 2, open:
```
http://localhost:26022
```

### Option C — Android Emulator / iOS Simulator
In Terminal 2, press:
- `a` — open Android emulator (requires Android Studio)
- `i` — open iOS simulator (Mac only, requires Xcode)
- `w` — open in web browser

---

## Project Structure

```
project-root/
├── artifacts/
│   ├── api-server/      — Backend API (Express + PostgreSQL)
│   ├── chef-app/        — Mobile App (Expo / React Native)
│   └── mockup-sandbox/  — UI component preview (Vite)
├── lib/
│   ├── api-spec/        — API contract (OpenAPI)
│   ├── api-zod/         — Auto-generated data validators
│   ├── api-client-react/— Auto-generated API hooks
│   └── db/              — Database schema (Drizzle ORM)
├── scripts/             — Utility scripts
├── pnpm-workspace.yaml  — Monorepo config
└── .env                 — Your local environment variables (create this)
```

---

## Useful Commands

```bash
# Install all dependencies
pnpm install

# Run API server (port 8080)
PORT=8080 pnpm --filter @workspace/api-server run dev

# Run Chef App / mobile (port 26022)
PORT=26022 pnpm --filter @workspace/chef-app run dev

# Run Canvas preview (port 8081)
PORT=8081 BASE_PATH=/__mockup pnpm --filter @workspace/mockup-sandbox run dev

# Check for TypeScript errors across all packages
pnpm run typecheck

# Regenerate API code from OpenAPI spec
pnpm --filter @workspace/api-spec run codegen

# Push database schema changes (dev only)
pnpm --filter @workspace/db run push
```

---

## Recommended VS Code Extensions

Install these for the best experience:

- **ESLint** — `dbaeumer.vscode-eslint`
- **Prettier** — `esbenp.prettier-vscode`
- **TypeScript** — built-in
- **Expo Tools** — `expo.vscode-expo-tools`
- **Tailwind CSS IntelliSense** — `bradlc.vscode-tailwindcss`

Install via VS Code: press `Ctrl+Shift+X` (or `Cmd+Shift+X` on Mac), search the name, click Install.

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| `pnpm: command not found` | Run `npm install -g pnpm` first |
| `Port already in use` | Change the PORT number or kill the process using that port |
| QR code not working | Make sure your phone and computer are on the same Wi-Fi |
| App shows blank screen | Wait 10–15 seconds for the bundle to compile, then refresh |
| TypeScript errors | Run `pnpm install` again, then `pnpm run typecheck` |
| Database errors | Check your `DATABASE_URL` in `.env`, or skip DB for mock-data-only mode |
