# Trade_End2EndTest
Markdown
# Trade_End2EndTest

End-to-end (E2E) test automation suite built with **Playwright** and **TypeScript** following the **Page Object Model (POM)** pattern for trading workflows (such as order entry, `BUY` / `SELL` order types, price validation, and order confirmation on AQX Trader).

## Architecture & Directory Structure

```text
Trade_End2EndTest/
├── pages/                  # Page Object classes (locators, actions, modal helpers)
│   ├── LoginPage.ts
│   ├── TradePageBuy.ts
│   ├── OrderConfirmation.ts
│   └── README.md
├── tests/                  # Test suites (*.spec.ts)
│   ├── testcase2_SELL.spec.ts
│   └── README.md
├── test-results/           # Generated traces, screenshots, and failure artifacts (gitignored)
├── playwright-report/      # HTML test report output (gitignored)
├── playwright.config.ts    # Playwright test runner settings
├── tsconfig.json           # TypeScript compiler configuration
├── package.json            # Dependencies and scripts
└── README.md

# Run all Playwright tests
npx playwright test

# Run tests with visible browser UI
npx playwright test --headed

# Run a specific spec file
npx playwright test tests/testcase2_SELL.spec.ts

# Filter by test title
npx playwright test -g "STOP LIMIT"

# Open the latest HTML report
npx playwright show-report

# Type-check TypeScript without emitting build files
npx tsc --noEmit
