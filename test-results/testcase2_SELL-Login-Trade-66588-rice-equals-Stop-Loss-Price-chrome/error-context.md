# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: testcase2_SELL.spec.ts >> Login & TradePage scenarios >> Order Type STOP LIMIT - Verify "Stop Loss must be less than price." when Stop Limit Price equals Stop Loss Price
- Location: tests\testcase2_SELL.spec.ts:130:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Stop Loss must be less than price.', { exact: true })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText('Stop Loss must be less than price.', { exact: true }) with timeout 5000ms
  - waiting for getByText('Stop Loss must be less than price.', { exact: true })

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
- text: Equity $1,009,002.11 Profit/Loss +$1,000.00 Margin Level 7,867.19%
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
- text: "AQX Announcement: : Welcome to AQX Trader! Server Time : 2026-12-15 10:10:42 All Favorites Top Picks Top Gainers Top Losers"
- img
- text: Symbol Last Price | Spread Chg % XAGUSD Silver vs US Dollar 42.773 0.013 CMD
- img
- text: +1.96% XAUUSD Gold vs Dollar 3,704.31 0.17 CMD
- img
- text: +1.07% XTIUSD WTI Crude Oil (min 0.01) 77.284 0.036 CMD
- img
- text: +0.75% EURAUD Euro vs Australian Dollar 1.66316 0.00100 FX
- img
- text: +0.64% UKOIL Brent Crude Oil (min 0.01) 83.937 0.040 CMD
- img
- text: +0.53% NZDJPY New Zealand Dollar vs Japanese Yen 86.556 0.021 FX
- img
- text: +0.41% USDCAD US Dollar vs Canadian Dollar 1.44181 0.00040 FX
- img
- text: +0.27% USDSGD US Dollar vs Singapore Dollar 1.29989 0.00025 FX
- img
- text: +0.11% NZDUSD New Zealand Dollar vs US Dollar 0.53491 0.00019 FX
- img
- text: +0.07% EURGBP Euro vs Great Britain Pound 0.83660 0.00030 FX
- img
- text: +0.07% XAGUSD Silver vs US Dollar Last Price 42.773
- img
- text: Chg (%)
- img
- text: +1.96% Spread 0.013 24hr High 42.985 24hr Low 41.783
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
- text: Open 42.669 High 42.985 Low 42.480 Close 42.773 Chg% +0.002 (+0.244%)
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
- text: Total 7 Profit/Loss +1,000.00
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
    - row "2026-12-15 09:59:06 3160864 XAGUSD SELL +133.00 +31.08% 0.2 1,000 429.19 42.919 42.786 8.583 47.208 -- wt|o:OHtTUoy8OzbiViclWdxg-D":
      - cell "2026-12-15 09:59:06"
      - cell "3160864"
      - cell "XAGUSD"
      - cell "SELL"
      - cell "+133.00"
      - cell "+31.08%"
      - cell "0.2"
      - cell "1,000"
      - cell "429.19"
      - cell "42.919"
      - cell "42.786"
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
    - row "2026-12-15 09:58:53 3160862 XAGUSD BUY -1,540.00 -36.00% 2 10,000 4,292.70 42.927 42.773 85.820 38.619 -- wt|o:8OJiEIhr_1Nsmdnr86NH-D":
      - cell "2026-12-15 09:58:53"
      - cell "3160862"
      - cell "XAGUSD"
      - cell "BUY"
      - cell "-1,540.00"
      - cell "-36.00%"
      - cell "2"
      - cell "10,000"
      - cell "4,292.70"
      - cell "42.927"
      - cell "42.773"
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
    - row "2026-12-15 09:30:46 3160858 XAGUSD SELL +96.00 +22.44% 0.2 1,000 428.82 42.882 42.786 8.577 47.171 -- wt|o:oabktQRJGpThiiXQxyzA-D":
      - cell "2026-12-15 09:30:46"
      - cell "3160858"
      - cell "XAGUSD"
      - cell "SELL"
      - cell "+96.00"
      - cell "+22.44%"
      - cell "0.2"
      - cell "1,000"
      - cell "428.82"
      - cell "42.882"
      - cell "42.786"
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
    - row "2026-12-15 09:30:21 3160857 XAGUSD SELL +91.00 +21.27% 0.2 1,000 428.77 42.877 42.786 8.577 47.171 -- wt|o:KtJHXDhpLWsbqL8Tmgrp-D":
      - cell "2026-12-15 09:30:21"
      - cell "3160857"
      - cell "XAGUSD"
      - cell "SELL"
      - cell "+91.00"
      - cell "+21.27%"
      - cell "0.2"
      - cell "1,000"
      - cell "428.77"
      - cell "42.877"
      - cell "42.786"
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
    - row "2026-12-15 09:24:46 3160856 XAGUSD SELL +128.00 +29.92% 0.2 1,000 429.14 42.914 42.786 42.200 50.000 -- wt|o:QBe4tuYumWntYogEOdIR-M":
      - cell "2026-12-15 09:24:46"
      - cell "3160856"
      - cell "XAGUSD"
      - cell "SELL"
      - cell "+128.00"
      - cell "+29.92%"
      - cell "0.2"
      - cell "1,000"
      - cell "429.14"
      - cell "42.914"
      - cell "42.786"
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
    - row "2026-12-15 09:17:47 3160855 XAGUSD SELL +122.00 +28.51% 0.2 1,000 429.08 42.908 42.786 8.581 47.196 -- wt|o:zMwLJtiq4vsV2msh9gQq-D":
      - cell "2026-12-15 09:17:47"
      - cell "3160855"
      - cell "XAGUSD"
      - cell "SELL"
      - cell "+122.00"
      - cell "+28.51%"
      - cell "0.2"
      - cell "1,000"
      - cell "429.08"
      - cell "42.908"
      - cell "42.786"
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
    - row "2026-12-15 08:53:43 3160849 XAGUSD BUY +1,970.00 +46.06% 2 10,000 4,257.60 42.576 42.773 85.114 38.301 -- wt|o:zsn0EgRDE9m41ysDkwPd-D":
      - cell "2026-12-15 08:53:43"
      - cell "3160849"
      - cell "XAGUSD"
      - cell "BUY"
      - cell "+1,970.00"
      - cell "+46.06%"
      - cell "2"
      - cell "10,000"
      - cell "4,257.60"
      - cell "42.576"
      - cell "42.773"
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
- button "BUY 42.786"
- button "SELL 42.773"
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
- textbox "$": "40.641"
- text: Stop Limit Price
- img
- textbox "$": "21.390"
- text: Stop Loss Price
- textbox "$": "21.39"
- text: Stop Loss must be greater than price. Points
- 'textbox "Min: 0"'
- text: Take Profit Price
- textbox "$"
- text: Points
- 'textbox "Min: 0"'
- text: Expiry Good Till Canceled
- img
- img
- text: Trade Details (USD)
- img
- img
- text: Trade Volume 10,695.00 Est. Margin Required 213.90 Amount Per Tick +/- 0.50 Potential Loss | Triggered by Stop Loss 0.00 Potential Gain | Triggered by Take Profit 0.00 Risk:Reward
- button "Place Sell Order"
```

# Test source

```ts
  63  |     await confirmationPage.waitForModalVisible();
  64  |     const modalStopLossPrice = await confirmationPage.getStopLossPrice();
  65  |     const modalTakeProfitPrice = await confirmationPage.getTakeProfitPrice();
  66  | 
  67  |     expect(modalStopLossPrice).toBeCloseTo(stopLossPrice, 2);
  68  |     expect(modalTakeProfitPrice).toBeGreaterThan(minTakeProfitOver50Percent);
  69  |     expect(modalTakeProfitPrice).toBeCloseTo(takeProfitPrice, 2);
  70  | 
  71  |     await confirmationPage.confirmOrder();
  72  |     await page.waitForTimeout(5000);
  73  |   });
  74  | 
  75  |   test('Order Type STOP LIMIT - Price 120% Last Price, Stop Limit Price 60% Last Price, SL 30% Last Price, TP 150% Last Price', async ({
  76  |     page,
  77  |   }) => {
  78  |     const tradePage = new TradePageBuy(page);
  79  |     const confirmationPage = new OrderConfirmationPage(page);
  80  | 
  81  |     await tradePage.selectOrderType('Stop Limit');
  82  | 
  83  |     // Select SELL only after choosing Order Type so the form does not revert to BUY
  84  |     await tradePage.selectSide('SELL');
  85  |     await expect(page.getByRole('button', { name: /place sell order/i })).toBeVisible({
  86  |       timeout: 10000,
  87  |     });
  88  | 
  89  |     await tradePage.setUnits(500);
  90  |     await expect(page.getByTestId('trade-input-volume')).toHaveValue('500');
  91  | 
  92  |     const lastPrice = await tradePage.getLastPrice();
  93  |     expect(lastPrice).toBeGreaterThan(0);
  94  | 
  95  |     const decimals = 3;
  96  |     const expectedOrderPrice = Number((lastPrice * 1.2).toFixed(decimals));
  97  |     const expectedStopLimitPrice = Number((lastPrice * 0.6).toFixed(decimals));
  98  |     const expectedStopLoss = Number((lastPrice * 0.3).toFixed(decimals));
  99  |     const expectedTakeProfit = Number((lastPrice * 1.5).toFixed(decimals));
  100 | 
  101 |     await tradePage.setOrderPrice(expectedOrderPrice);
  102 |     await tradePage.setStopLimitPrice(expectedStopLimitPrice);
  103 |     await tradePage.setStopLossPrice(expectedStopLoss);
  104 |     await tradePage.setTakeProfitPrice(expectedTakeProfit);
  105 | 
  106 |     const actualOrderPrice = await tradePage.getOrderPrice();
  107 |     const actualStopLimitPrice = await tradePage.getStopLimitPrice();
  108 |     const actualStopLossPrice = await tradePage.getStopLossPrice();
  109 |     const actualTakeProfitPrice = await tradePage.getTakeProfitPrice();
  110 | 
  111 |     expect(actualOrderPrice).toBeCloseTo(expectedOrderPrice, 2);
  112 |     expect(actualStopLimitPrice).toBeCloseTo(expectedStopLimitPrice, 2);
  113 |     expect(actualStopLossPrice).toBeCloseTo(expectedStopLoss, 2);
  114 |     expect(actualTakeProfitPrice).toBeCloseTo(expectedTakeProfit, 2);
  115 | 
  116 |     // Click Place Sell Order
  117 |     await tradePage.submitOrder();
  118 | 
  119 |     await confirmationPage.waitForModalVisible();
  120 |     const modalStopLossPrice = await confirmationPage.getStopLossPrice();
  121 |     const modalTakeProfitPrice = await confirmationPage.getTakeProfitPrice();
  122 | 
  123 |     expect(modalStopLossPrice).toBeCloseTo(actualStopLossPrice, 2);
  124 |     expect(modalTakeProfitPrice).toBeCloseTo(actualTakeProfitPrice, 2);
  125 | 
  126 |     await confirmationPage.confirmOrder();
  127 |     await page.waitForTimeout(5000);
  128 |   });
  129 | 
  130 |   test('Order Type STOP LIMIT - Verify "Stop Loss must be less than price." when Stop Limit Price equals Stop Loss Price', async ({
  131 |     page,
  132 |   }) => {
  133 |     const tradePage = new TradePageBuy(page);
  134 | 
  135 |     await tradePage.selectOrderType('Stop Limit');
  136 | 
  137 |     // Select SELL only after choosing Order Type so the form does not revert to BUY
  138 |     await tradePage.selectSide('SELL');
  139 |     await expect(page.getByRole('button', { name: /place sell order/i })).toBeVisible({
  140 |       timeout: 10000,
  141 |     });
  142 | 
  143 |     await tradePage.setUnits(500);
  144 |     await expect(page.getByTestId('trade-input-volume')).toHaveValue('500');
  145 | 
  146 |     const lastPrice = await tradePage.getLastPrice();
  147 |     expect(lastPrice).toBeGreaterThan(0);
  148 | 
  149 |     const decimals = 3;
  150 |     const expectedOrderPrice = Number((lastPrice * 0.95).toFixed(decimals));
  151 |     const equalPriceValue = Number((lastPrice * 0.5).toFixed(decimals)); // or fixed 20.000 as in the screenshot
  152 | 
  153 |     await tradePage.setOrderPrice(expectedOrderPrice);
  154 |     await tradePage.setStopLimitPrice(equalPriceValue);
  155 |     await tradePage.setStopLossPrice(equalPriceValue);
  156 | 
  157 |     const actualStopLimitPrice = await tradePage.getStopLimitPrice();
  158 |     const actualStopLossPrice = await tradePage.getStopLossPrice();
  159 |     expect(actualStopLossPrice).toBeCloseTo(actualStopLimitPrice, 2);
  160 | 
  161 |     // Verify the error message "Stop Loss must be less than price." is displayed
  162 |     const slErrorMessage = page.getByText('Stop Loss must be less than price.', { exact: true });
> 163 |     await expect(slErrorMessage).toBeVisible();
      |                                  ^ Error: expect(locator).toBeVisible() failed
  164 |   });
  165 | 
  166 |   test('Order Type STOP LIMIT - Price 90% Last Price, Stop Limit Price 60% Last Price, SL 30% Last Price, TP 150% Last Price then error message appears', async ({
  167 |     page,
  168 |   }) => {
  169 |     const tradePage = new TradePageBuy(page);
  170 |     const confirmationPage = new OrderConfirmationPage(page);
  171 | 
  172 |     await tradePage.selectOrderType('Stop Limit');
  173 | 
  174 |     // Select SELL only after choosing Order Type so the form does not revert to BUY
  175 |     await tradePage.selectSide('SELL');
  176 |     await expect(page.getByRole('button', { name: /place sell order/i })).toBeVisible({
  177 |       timeout: 10000,
  178 |     });
  179 | 
  180 |     await tradePage.setUnits(500);
  181 |     await expect(page.getByTestId('trade-input-volume')).toHaveValue('500');
  182 | 
  183 |     const lastPrice = await tradePage.getLastPrice();
  184 |     expect(lastPrice).toBeGreaterThan(0);
  185 | 
  186 |     const decimals = 3;
  187 |     const expectedOrderPrice = Number((lastPrice * 0.9).toFixed(decimals));
  188 |     const expectedStopLimitPrice = Number((lastPrice * 0.6).toFixed(decimals));
  189 |     const expectedStopLoss = Number((lastPrice * 0.3).toFixed(decimals));
  190 |     const expectedTakeProfit = Number((lastPrice * 1.5).toFixed(decimals));
  191 | 
  192 |     await tradePage.setOrderPrice(expectedOrderPrice);
  193 |     await tradePage.setStopLimitPrice(expectedStopLimitPrice);
  194 |     await tradePage.setStopLossPrice(expectedStopLoss);
  195 |     await tradePage.setTakeProfitPrice(expectedTakeProfit);
  196 | 
  197 |     const actualOrderPrice = await tradePage.getOrderPrice();
  198 |     const actualStopLimitPrice = await tradePage.getStopLimitPrice();
  199 |     const actualStopLossPrice = await tradePage.getStopLossPrice();
  200 |     const actualTakeProfitPrice = await tradePage.getTakeProfitPrice();
  201 | 
  202 |     expect(actualOrderPrice).toBeCloseTo(expectedOrderPrice, 2);
  203 |     expect(actualStopLimitPrice).toBeCloseTo(expectedStopLimitPrice, 2);
  204 |     expect(actualStopLossPrice).toBeCloseTo(expectedStopLoss, 2);
  205 |     expect(actualTakeProfitPrice).toBeCloseTo(expectedTakeProfit, 2);
  206 | 
  207 |     // Click Place Sell Order and confirm on the modal
  208 |     await tradePage.submitOrder();
  209 | 
  210 |     await confirmationPage.waitForModalVisible();
  211 |     const modalStopLossPrice = await confirmationPage.getStopLossPrice();
  212 |     const modalTakeProfitPrice = await confirmationPage.getTakeProfitPrice();
  213 | 
  214 |     expect(modalStopLossPrice).toBeCloseTo(actualStopLossPrice, 2);
  215 |     expect(modalTakeProfitPrice).toBeCloseTo(actualTakeProfitPrice, 2);
  216 | 
  217 |     await confirmationPage.confirmOrder();
  218 | 
  219 |     // Verify the error notification element "Invalid Price submitted." appears
  220 |     const errorNotification = page
  221 |       .getByTestId('notification-box-description')
  222 |       .filter({ hasText: /Invalid Price submitted\./i })
  223 |       .first();
  224 |     await expect(errorNotification).toBeVisible({ timeout: 10000 });
  225 |     await expect(errorNotification).toHaveText(/Invalid Price submitted\./i);
  226 |   });
  227 | });
```