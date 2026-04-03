# Playwright TypeScript Automation - SauceDemo

This project automates the SauceDemo purchase flow using Playwright with TypeScript.

## What This Covers

- Login with `standard_user`
- Add item to cart
- Complete checkout
- Verify order confirmation

## Prerequisites

- Node.js 18+ (Node.js 20 recommended)
- npm

## Setup

```bash
npm install
npx playwright install
```

If your machine has low disk space and Chromium headless shell download fails, use:

```bash
npx playwright install chromium --no-shell
```

## Run Tests

Run all tests:

```bash
npx playwright test
```

Run in headed mode:

```bash
npx playwright test --headed
```

Open the last HTML report:

```bash
npx playwright show-report
```

## Project Structure

```text
.
|- tests/
|  |- saucedemo.spec.ts
|- playwright.config.ts
|- tsconfig.json
|- package.json
|- .github/workflows/playwright.yml
```

## CI with GitHub Actions

Workflow file:

- `.github/workflows/playwright.yml`

It runs on:

- Push to `main` or `master`
- Pull requests
- Manual trigger (`workflow_dispatch`)

Steps performed in CI:

1. Checkout repository
2. Setup Node.js
3. Install dependencies with `npm ci`
4. Install Playwright browsers with system dependencies
5. Run Playwright tests
6. Upload HTML report as artifact