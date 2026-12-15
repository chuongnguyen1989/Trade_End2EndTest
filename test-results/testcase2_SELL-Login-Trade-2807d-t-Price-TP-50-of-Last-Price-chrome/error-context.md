# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: testcase2_SELL.spec.ts >> Login & TradePage scenarios >> Order Type STOP - Units 500, Price 50, SL 10% of Last Price, TP > 50% of Last Price
- Location: tests\testcase2_SELL.spec.ts:18:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Order Confirmation', { exact: true })
Expected: visible
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText('Order Confirmation', { exact: true }) with timeout 5000ms
  - waiting for getByText('Order Confirmation', { exact: true })
  - Target page, context or browser has been closed

```

```yaml
- img "COMPANY_LOGO"
- button:
  - img
- textbox "Symbol / Name"
- button "Manage Funds":
  - img
  - text: Manage Funds
- button "Try Demo on Mobile":
  - img
  - text: Try Demo on Mobile
- text: Equity $1,008,657.11 Profit/Loss +$655.00 Margin Level 7,864.50%
- img
- text: C Chuong Nguyen DEMO
- img
- img
- img
- img
- text: Trade
- img
- text: Markets
- img
- text: Assets
- img
- text: Signal
- img
- text: News
- img
- text: Calendar
- img
- text: Learn
- img
- text: Copy Trade
- img
- text: "AQX Announcement: : Welcome to AQX Trader! Server Time : 2026-12-15 10:11:10 All Favorites Top Picks Top Gainers Top Losers"
- img
- text: Symbol Last Price | Spread Chg % XAGUSD Silver vs US Dollar 42.753 0.024 CMD
- img
- text: +1.91% XAUUSD Gold vs Dollar 3,703.71 0.20 CMD
- img
- text: +1.05% XTIUSD WTI Crude Oil (min 0.01) 77.275 0.036 CMD
- img
- text: +0.74% EURAUD Euro vs Australian Dollar 1.66286 0.00100 FX
- img
- text: +0.62% UKOIL Brent Crude Oil (min 0.01) 83.936 0.040 CMD
- img
- text: +0.53% NZDJPY New Zealand Dollar vs Japanese Yen 86.580 0.021 FX
- img
- text: +0.44% USDCAD US Dollar vs Canadian Dollar 1.44176 0.00040 FX
- img
- text: +0.26% USDSGD US Dollar vs Singapore Dollar 1.29989 0.00025 FX
- img
- text: +0.11% NZDUSD New Zealand Dollar vs US Dollar 0.53503 0.00019 FX
- img
- text: +0.09% EURGBP Euro vs Great Britain Pound 0.83651 0.00030 FX
- img
- text: +0.06% XAGUSD Silver vs US Dollar Last Price 42.753
- img
- text: Chg (%)
- img
- text: +1.91% Spread 0.024 24hr High 42.985 24hr Low 41.783
- button:
  - img
- button:
  - img
- text: 1m 5m 15m 30m 1H 4H 1D 1W 1M
- img
- img
- img
- img
- text: Indicator Original Trading View
- img
- img
- img
- img
- img
- img
- img
- img
- text: lock_open visibility delete
- table:
  - row:
    - cell
    - cell
    - cell
  - row:
    - cell
    - cell
    - cell
- text: Open 42.669 High 42.985 Low 42.480 Close 42.753 Chg% +0.002 (+0.197%)
- img
- img
- text: Open Positions (7) Pending Orders (10) Positions History Orders & Deals
- img
- text: Hide Other Symbols Bulk Close
- img
- button "Summary":
  - img
  - text: Summary
- button "DD/MM/YYYY - DD/MM/YYYY":
  - text: DD/MM/YYYY - DD/MM/YYYY
  - img
- button "Filter":
  - img
  - text: Filter
- button:
  - img
- text: Total 7 Profit/Loss +645.00
- table:
  - rowgroup:
    - row "Open Date Order No. Symbol Type Profit/Loss ROI% Volume Units Margin Used Entry Price Current Price Take Profit Stop Loss Swap Comment Track Edit Share Close":
      - columnheader "Open Date"
      - columnheader "Order No."
      - columnheader "Symbol"
      - columnheader "Type"
      - columnheader "Profit/Loss"
      - columnheader "ROI%"
      - columnheader "Volume"
      - columnheader "Units"
      - columnheader "Margin Used"
      - columnheader "Entry Price"
      - columnheader "Current Price"
      - columnheader "Take Profit"
      - columnheader "Stop Loss"
      - columnheader "Swap"
      - columnheader "Comment"
      - columnheader "Track"
      - columnheader "Edit"
      - columnheader "Share"
      - columnheader "Close"
  - rowgroup:
    - row "2026-12-15 09:59:06 3160864 XAGUSD SELL +142.00 +33.20% 0.2 1,000 429.19 42.919 42.777 8.583 47.208 -- wt|o:OHtTUoy8OzbiViclWdxg-D":
      - cell "2026-12-15 09:59:06"
      - cell "3160864"
      - cell "XAGUSD"
      - cell "SELL"
      - cell "+142.00"
      - cell "+33.20%"
      - cell "0.2"
      - cell "1,000"
      - cell "429.19"
      - cell "42.919"
      - cell "42.777"
      - cell "8.583"
      - cell "47.208"
      - cell "--"
      - cell "wt|o:OHtTUoy8OzbiViclWdxg-D"
      - cell:
        - button:
          - img
      - cell:
        - button:
          - img
      - cell:
        - button:
          - img
      - cell:
        - button:
          - img
    - row "2026-12-15 09:58:53 3160862 XAGUSD BUY -1,740.00 -40.70% 2 10,000 4,292.70 42.927 42.753 85.820 38.619 -- wt|o:8OJiEIhr_1Nsmdnr86NH-D":
      - cell "2026-12-15 09:58:53"
      - cell "3160862"
      - cell "XAGUSD"
      - cell "BUY"
      - cell "-1,740.00"
      - cell "-40.70%"
      - cell "2"
      - cell "10,000"
      - cell "4,292.70"
      - cell "42.927"
      - cell "42.753"
      - cell "85.820"
      - cell "38.619"
      - cell "--"
      - cell "wt|o:8OJiEIhr_1Nsmdnr86NH-D"
      - cell:
        - button:
          - img
      - cell:
        - button:
          - img
      - cell:
        - button:
          - img
      - cell:
        - button:
          - img
    - row "2026-12-15 09:30:46 3160858 XAGUSD SELL +105.00 +24.55% 0.2 1,000 428.82 42.882 42.777 8.577 47.171 -- wt|o:oabktQRJGpThiiXQxyzA-D":
      - cell "2026-12-15 09:30:46"
      - cell "3160858"
      - cell "XAGUSD"
      - cell "SELL"
      - cell "+105.00"
      - cell "+24.55%"
      - cell "0.2"
      - cell "1,000"
      - cell "428.82"
      - cell "42.882"
      - cell "42.777"
      - cell "8.577"
      - cell "47.171"
      - cell "--"
      - cell "wt|o:oabktQRJGpThiiXQxyzA-D"
      - cell:
        - button:
          - img
      - cell:
        - button:
          - img
      - cell:
        - button:
          - img
      - cell:
        - button:
          - img
    - row "2026-12-15 09:30:21 3160857 XAGUSD SELL +100.00 +23.38% 0.2 1,000 428.77 42.877 42.777 8.577 47.171 -- wt|o:KtJHXDhpLWsbqL8Tmgrp-D":
      - cell "2026-12-15 09:30:21"
      - cell "3160857"
      - cell "XAGUSD"
      - cell "SELL"
      - cell "+100.00"
      - cell "+23.38%"
      - cell "0.2"
      - cell "1,000"
      - cell "428.77"
      - cell "42.877"
      - cell "42.777"
      - cell "8.577"
      - cell "47.171"
      - cell "--"
      - cell "wt|o:KtJHXDhpLWsbqL8Tmgrp-D"
      - cell:
        - button:
          - img
      - cell:
        - button:
          - img
      - cell:
        - button:
          - img
      - cell:
        - button:
          - img
    - row "2026-12-15 09:24:46 3160856 XAGUSD SELL +137.00 +32.03% 0.2 1,000 429.14 42.914 42.777 42.200 50.000 -- wt|o:QBe4tuYumWntYogEOdIR-M":
      - cell "2026-12-15 09:24:46"
      - cell "3160856"
      - cell "XAGUSD"
      - cell "SELL"
      - cell "+137.00"
      - cell "+32.03%"
      - cell "0.2"
      - cell "1,000"
      - cell "429.14"
      - cell "42.914"
      - cell "42.777"
      - cell "42.200"
      - cell "50.000"
      - cell "--"
      - cell "wt|o:QBe4tuYumWntYogEOdIR-M"
      - cell:
        - button:
          - img
      - cell:
        - button:
          - img
      - cell:
        - button:
          - img
      - cell:
        - button:
          - img
    - row "2026-12-15 09:17:47 3160855 XAGUSD SELL +131.00 +30.62% 0.2 1,000 429.08 42.908 42.777 8.581 47.196 -- wt|o:zMwLJtiq4vsV2msh9gQq-D":
      - cell "2026-12-15 09:17:47"
      - cell "3160855"
      - cell "XAGUSD"
      - cell "SELL"
      - cell "+131.00"
      - cell "+30.62%"
      - cell "0.2"
      - cell "1,000"
      - cell "429.08"
      - cell "42.908"
      - cell "42.777"
      - cell "8.581"
      - cell "47.196"
      - cell "--"
      - cell "wt|o:zMwLJtiq4vsV2msh9gQq-D"
      - cell:
        - button:
          - img
      - cell:
        - button:
          - img
      - cell:
        - button:
          - img
      - cell:
        - button:
          - img
    - row "2026-12-15 08:53:43 3160849 XAGUSD BUY +1,770.00 +41.40% 2 10,000 4,257.60 42.576 42.753 85.114 38.301 -- wt|o:zsn0EgRDE9m41ysDkwPd-D":
      - cell "2026-12-15 08:53:43"
      - cell "3160849"
      - cell "XAGUSD"
      - cell "BUY"
      - cell "+1,770.00"
      - cell "+41.40%"
      - cell "2"
      - cell "10,000"
      - cell "4,257.60"
      - cell "42.576"
      - cell "42.753"
      - cell "85.114"
      - cell "38.301"
      - cell "--"
      - cell "wt|o:zsn0EgRDE9m41ysDkwPd-D"
      - cell:
        - button:
          - img
      - cell:
        - button:
          - img
      - cell:
        - button:
          - img
      - cell:
        - button:
          - img
- text: Trade Specification
- button "BUY 42.777"
- button "SELL 42.753"
- text: Order Type Stop
- img
- text: Units
- button "Swap to Volume":
  - img
  - text: Swap to Volume
- 'textbox "Min: 500"': "500"
- text: Volume 0.1 Fill Policy Return
- img
- text: "One point equals: 0.001 Price"
- img
- textbox "$": "50.000"
- text: Stop Loss Price
- textbox "$": "4.274"
- text: Stop Loss must be greater than price. Points
- 'textbox "Min: 0"': "-45726"
- text: Take Profit Price
- textbox "$": "68.387"
- text: Take Profit must be less than price. Points
- 'textbox "Min: 0"': "-18387"
- text: Expiry Good Till Canceled
- img
- img
- text: Trade Details (USD)
- img
- img
- text: "Trade Volume 25,000.00 Est. Margin Required 500.00 Amount Per Tick +/- 0.50 Potential Loss | Triggered by Stop Loss 22,863.00 Potential Gain | Triggered by Take Profit -9,193.50 Risk:Reward 1 : 0.40"
- button "Place Sell Order"
```

# Test source

```ts
  1  | import { Page, Locator, expect } from '@playwright/test';
  2  | 
  3  | export type ConfirmationFieldLabel = 'Volume' | 'Stop Loss' | 'Take Profit' | 'Fill Policy';
  4  | 
  5  | export class OrderConfirmationPage {
  6  |     private readonly page: Page;
  7  |     private readonly modalHeading: Locator;
  8  |     private readonly orderConfirmationMessage: Locator;
  9  |     private readonly confirmButton: Locator;
  10 |     private readonly cancelButton: Locator;
  11 | 
  12 |     constructor(page: Page) {
  13 |         this.page = page;
  14 |         this.modalHeading = page.getByText('Order Confirmation', { exact: true });
  15 |         this.orderConfirmationMessage = page.getByTestId('order-confirmation-message');
  16 |         this.confirmButton = page.getByRole('button', { name: /^confirm$/i });
  17 |         this.cancelButton = page.getByRole('button', { name: /^cancel$/i });
  18 |     }
  19 | 
  20 |     private confirmationRowValue(labelText: ConfirmationFieldLabel): Locator {
  21 |         const label = this.page
  22 |             .getByTestId('trade-confirmation-label')
  23 |             .filter({ has: this.page.getByText(labelText, { exact: true }) })
  24 |             .first();
  25 | 
  26 |         return label.locator('xpath=..').locator('[data-testid="trade-confirmation-value"]').first();
  27 |     }
  28 | 
  29 |     async waitForModalVisible(): Promise<void> {
> 30 |         await expect(this.modalHeading).toBeVisible();
     |                                         ^ Error: expect(locator).toBeVisible() failed
  31 |     }
  32 | 
  33 |     async getStopLossText(): Promise<string> {
  34 |         const locator = this.confirmationRowValue('Stop Loss');
  35 |         await expect(locator).toBeVisible();
  36 |         return (await locator.innerText()).trim();
  37 |     }
  38 | 
  39 |     async getStopLossPrice(): Promise<number> {
  40 |         const text = await this.getStopLossText();
  41 |         const value = Number(text.replace(/[^0-9.-]/g, ''));
  42 |         expect(Number.isFinite(value)).toBeTruthy();
  43 |         return value;
  44 |     }
  45 | 
  46 |     async getTakeProfitText(): Promise<string> {
  47 |         const locator = this.confirmationRowValue('Take Profit');
  48 |         await expect(locator).toBeVisible();
  49 |         return (await locator.innerText()).trim();
  50 |     }
  51 | 
  52 |     async getTakeProfitPrice(): Promise<number> {
  53 |         const text = await this.getTakeProfitText();
  54 |         const value = Number(text.replace(/[^0-9.-]/g, ''));
  55 |         expect(Number.isFinite(value)).toBeTruthy();
  56 |         return value;
  57 |     }
  58 | 
  59 |     async confirmOrder(): Promise<void> {
  60 |         await expect(this.confirmButton).toBeEnabled();
  61 |         await this.confirmButton.click();
  62 |     }
  63 | 
  64 |     async cancelOrder(): Promise<void> {
  65 |         await expect(this.cancelButton).toBeEnabled();
  66 |         await this.cancelButton.click();
  67 |     }
  68 | }
```