# Playwright Screenshot Capture

Captures screenshots of the VetFlow UI into **timestamped folders**, organized by group.

## Structure

```
playwright/
├── playwright.config.ts     # config (committed)
├── package.json             # @playwright/test (committed)
├── landing/
│   └── landing.spec.ts      # script (committed)
├── staff/
│   └── staff.spec.ts        # script (committed)
└── utils/
    └── timestamp.ts         # timestamp helper (committed)

# Generated at runtime (gitignored):
#   playwright/landing/10-41PM - 12Dec2026/landing-full.jpg
#   playwright/staff/10-41PM - 12Dec2026/staff-login-full.jpg
```

Each run creates a new folder named like `10-41PM - 12Dec2026` inside the group folder.
(Colons are replaced with `-` because macOS forbids `:` in filenames.)

## Setup

```bash
cd playwright
npm install
npx playwright install chromium
```

## Run

Start the UI dev server first (in another terminal):

```bash
cd vetflow_ui
npm run dev        # http://localhost:3000
```

Then capture:

```bash
cd playwright
npm run capture            # all groups
npm run capture:landing    # landing only
npm run capture:staff      # staff only
```

Override the target URL with `VETFLOW_BASE_URL` if the UI runs elsewhere.

## What is committed vs ignored

- **Committed:** the scripts (`*.spec.ts`), config, `package.json`, helper.
- **Gitignored:** the generated timestamped screenshot folders, `results/`, reports, `node_modules/`.