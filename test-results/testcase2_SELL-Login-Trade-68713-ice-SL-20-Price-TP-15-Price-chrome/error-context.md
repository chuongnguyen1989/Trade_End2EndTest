# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: testcase2_SELL.spec.ts >> Login & TradePage scenarios - SELL >> Order Type STOP LIMIT - SELL Price 90% Last Price, Stop Limit 70% Price, SL > 20% Price, TP < 15% Price
- Location: tests\testcase2_SELL.spec.ts:83:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Order Confirmation', { exact: true })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText('Order Confirmation', { exact: true }) with timeout 5000ms
  - waiting for getByText('Order Confirmation', { exact: true })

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
- text: Equity $1,009,162.11 Profit/Loss +$1,160.00 Margin Level 7,868.43%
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
- text: "hihi: hihihii Server Time : 2026-12-15 10:24:20 All Favorites Top Picks Top Gainers Top Losers"
- img
- text: Symbol Last Price | Spread Chg % XAGUSD Silver vs US Dollar 42.785 0.017 CMD
- img
- text: +1.99% XAUUSD Gold vs Dollar 3,702.28 0.15 CMD
- img
- text: +1.02% EURAUD Euro vs Australian Dollar 1.66356 0.00100 FX
- img
- text: +0.66% XTIUSD WTI Crude Oil (min 0.01) 76.985 0.036 CMD
- img
- text: +0.36% NZDJPY New Zealand Dollar vs Japanese Yen 86.579 0.019 FX
- img
- text: +0.44% USDCAD US Dollar vs Canadian Dollar 1.44155 0.00040 FX
- img
- text: +0.25% UKOIL Brent Crude Oil (min 0.01) 83.550 0.040 CMD
- img
- text: +0.06% USDSGD US Dollar vs Singapore Dollar 1.29980 0.00025 FX
- img
- text: +0.11% NZDUSD New Zealand Dollar vs US Dollar 0.53507 0.00019 FX
- img
- text: +0.10% NZDCHF New Zealand Dollar vs Swiss Franc 0.46356 0.00019 FX
- img
- text: +0.06% XAGUSD Silver vs US Dollar Last Price 42.785
- img
- text: Chg (%)
- img
- text: +1.99% Spread 0.017 24hr High 42.985 24hr Low 41.783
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
- text: Open 42.669 High 42.985 Low 42.480 Close 42.785 Chg% +0.003 (+0.272%)
- img
- img
- text: Open Positions (7) Pending Orders (12) Positions History Orders & Deals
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
- text: Total 7 Profit/Loss +1,160.00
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
    - row "2026-12-15 09:59:06 3160864 XAGUSD SELL +117.00 +27.34% 0.2 1,000 429.19 42.919 42.802 8.583 47.208 -- wt|o:OHtTUoy8OzbiViclWdxg-D":
      - cell "2026-12-15 09:59:06"
      - cell "3160864"
      - cell "XAGUSD"
      - cell "SELL"
      - cell "+117.00"
      - cell "+27.34%"
      - cell "0.2"
      - cell "1,000"
      - cell "429.19"
      - cell "42.919"
      - cell "42.802"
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
    - row "2026-12-15 09:58:53 3160862 XAGUSD BUY -1,420.00 -33.19% 2 10,000 4,292.70 42.927 42.785 85.820 38.619 -- wt|o:8OJiEIhr_1Nsmdnr86NH-D":
      - cell "2026-12-15 09:58:53"
      - cell "3160862"
      - cell "XAGUSD"
      - cell "BUY"
      - cell "-1,420.00"
      - cell "-33.19%"
      - cell "2"
      - cell "10,000"
      - cell "4,292.70"
      - cell "42.927"
      - cell "42.785"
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
    - row "2026-12-15 09:30:46 3160858 XAGUSD SELL +80.00 +18.69% 0.2 1,000 428.82 42.882 42.802 8.577 47.171 -- wt|o:oabktQRJGpThiiXQxyzA-D":
      - cell "2026-12-15 09:30:46"
      - cell "3160858"
      - cell "XAGUSD"
      - cell "SELL"
      - cell "+80.00"
      - cell "+18.69%"
      - cell "0.2"
      - cell "1,000"
      - cell "428.82"
      - cell "42.882"
      - cell "42.802"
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
    - row "2026-12-15 09:30:21 3160857 XAGUSD SELL +75.00 +17.52% 0.2 1,000 428.77 42.877 42.802 8.577 47.171 -- wt|o:KtJHXDhpLWsbqL8Tmgrp-D":
      - cell "2026-12-15 09:30:21"
      - cell "3160857"
      - cell "XAGUSD"
      - cell "SELL"
      - cell "+75.00"
      - cell "+17.52%"
      - cell "0.2"
      - cell "1,000"
      - cell "428.77"
      - cell "42.877"
      - cell "42.802"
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
    - row "2026-12-15 09:24:46 3160856 XAGUSD SELL +112.00 +26.17% 0.2 1,000 429.14 42.914 42.802 42.200 50.000 -- wt|o:QBe4tuYumWntYogEOdIR-M":
      - cell "2026-12-15 09:24:46"
      - cell "3160856"
      - cell "XAGUSD"
      - cell "SELL"
      - cell "+112.00"
      - cell "+26.17%"
      - cell "0.2"
      - cell "1,000"
      - cell "429.14"
      - cell "42.914"
      - cell "42.802"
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
    - row "2026-12-15 09:17:47 3160855 XAGUSD SELL +106.00 +24.77% 0.2 1,000 429.08 42.908 42.802 8.581 47.196 -- wt|o:zMwLJtiq4vsV2msh9gQq-D":
      - cell "2026-12-15 09:17:47"
      - cell "3160855"
      - cell "XAGUSD"
      - cell "SELL"
      - cell "+106.00"
      - cell "+24.77%"
      - cell "0.2"
      - cell "1,000"
      - cell "429.08"
      - cell "42.908"
      - cell "42.802"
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
    - row "2026-12-15 08:53:43 3160849 XAGUSD BUY +2,090.00 +48.85% 2 10,000 4,257.60 42.576 42.785 85.114 38.301 -- wt|o:zsn0EgRDE9m41ysDkwPd-D":
      - cell "2026-12-15 08:53:43"
      - cell "3160849"
      - cell "XAGUSD"
      - cell "BUY"
      - cell "+2,090.00"
      - cell "+48.85%"
      - cell "2"
      - cell "10,000"
      - cell "4,257.60"
      - cell "42.576"
      - cell "42.785"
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
- button "BUY 42.802"
- button "SELL 42.785"
- text: Order Type Stop Limit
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
- textbox "$": "38.505"
- text: Stop Limit Price
- img
- textbox "$": "26.954"
- text: Stop Loss Price
- textbox "$": "48.131"
- text: Points
- 'textbox "Min: 0"': "21177"
- text: Take Profit Price
- textbox "$": "30.804"
- text: Take Profit must be less than price. Points
- 'textbox "Min: 0"': "-3850"
- text: Expiry Good Till Canceled
- img
- img
- text: Trade Details (USD)
- img
- img
- text: "Trade Volume 13,477.00 Est. Margin Required 269.54 Amount Per Tick +/- 0.50 Potential Loss | Triggered by Stop Loss -10,588.50 Potential Gain | Triggered by Take Profit -1,925.00 Risk:Reward 1 : 0.18"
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