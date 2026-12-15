# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: testcase2_SELL.spec.ts >> Login & TradePage scenarios >> Order Type STOP - Units 500, Price 80% Last Price, SL > 30% Price, TP 5% lower than Price
- Location: tests\testcase2_SELL.spec.ts:18:3

# Error details

```
Error: locator.scrollIntoViewIfNeeded: Target page, context or browser has been closed
Call log:
  - waiting for getByRole('option', { name: /^stop$/i }).or(locator('[role="listbox"] [data-value="STOP"], [role="listbox"] [data-value="stop"]')).or(locator('[data-value="STOP"], [data-value="stop"]')).last()

```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test';
  2   | import { LoginPage } from '../pages/LoginPage';
  3   | import { TradePageBuy } from '../pages/TradePageBuy';
  4   | import { OrderConfirmationPage } from '../pages/OrderConfirmation';
  5   | 
  6   | test.setTimeout(120000);
  7   | 
  8   | const LOGIN_URL = 'https://aqxtrader.aquariux.com/web/login';
  9   | 
  10  | test.describe('Login & TradePage scenarios', () => {
  11  |   test.beforeEach(async ({ page }) => {
  12  |     await page.goto(LOGIN_URL);
  13  |     const loginPage = new LoginPage(page);
  14  |     await loginPage.loginvalidUser();
  15  |     await expect(page).toHaveURL(/\/web\/trade/);
  16  |   });
  17  | 
  18  |   test('Order Type STOP - Units 500, Price 80% Last Price, SL > 30% Price, TP 5% lower than Price', async ({
  19  |     page,
  20  |   }) => {
  21  |     const tradePage = new TradePageBuy(page);
  22  |     const confirmationPage = new OrderConfirmationPage(page);
  23  | 
  24  |     await tradePage.selectSide('SELL');
  25  | 
  26  |     const orderTypeDropdown = page.getByTestId('trade-dropdown-order-type');
  27  |     await expect(orderTypeDropdown).toBeVisible({ timeout: 10000 });
  28  |     await orderTypeDropdown.click();
  29  | 
  30  |     const stopOption = page
  31  |       .getByRole('option', { name: /^stop$/i })
  32  |       .or(page.locator('[role="listbox"] [data-value="STOP"], [role="listbox"] [data-value="stop"]'))
  33  |       .or(page.locator('[data-value="STOP"], [data-value="stop"]'))
  34  |       .last();
> 35  |     await stopOption.scrollIntoViewIfNeeded();
      |                      ^ Error: locator.scrollIntoViewIfNeeded: Target page, context or browser has been closed
  36  |     await stopOption.click({ force: true });
  37  |     await expect(orderTypeDropdown).toContainText(/stop/i, { timeout: 10000 });
  38  | 
  39  |     // Ensure SELL side stays active after selecting Stop order type
  40  |     await tradePage.selectSide('SELL');
  41  |     await expect(page.getByRole('button', { name: /place sell order/i })).toBeVisible({
  42  |       timeout: 10000,
  43  |     });
  44  | 
  45  |     await tradePage.setUnits(500);
  46  |     await expect(page.getByTestId('trade-input-volume')).toHaveValue('500');
  47  | 
  48  |     await expect
  49  |       .poll(async () => await tradePage.getLastPrice(), { timeout: 15000 })
  50  |       .toBeGreaterThan(0);
  51  |     const lastPrice = await tradePage.getLastPrice();
  52  | 
  53  |     // Price = 80% of Last Price
  54  |     const expectedStopPrice = Number((lastPrice * 0.8).toFixed(5));
  55  |     const stopPriceInput = page.locator('input[name="price"], input[placeholder="$"]').first();
  56  |     await stopPriceInput.click();
  57  |     await stopPriceInput.fill(String(expectedStopPrice));
  58  |     await expect(stopPriceInput).toHaveValue(String(expectedStopPrice));
  59  | 
  60  |     // Stop Loss > 30% above Price (e.g., 35% above Price -> 1.35 * expectedStopPrice)
  61  |     const minStopLossOver30Percent = Number((expectedStopPrice * 1.3).toFixed(5));
  62  |     const expectedStopLoss = Number((expectedStopPrice * 1.35).toFixed(5));
  63  | 
  64  |     // Take Profit is 5% lower than Price (0.95 * expectedStopPrice)
  65  |     const expectedTakeProfit = Number((expectedStopPrice * 0.95).toFixed(5));
  66  | 
  67  |     await tradePage.setStopLossPrice(expectedStopLoss);
  68  |     await tradePage.setTakeProfitPrice(expectedTakeProfit);
  69  | 
  70  |     const stopLossPrice = await tradePage.getStopLossPrice();
  71  |     const takeProfitPrice = await tradePage.getTakeProfitPrice();
  72  | 
  73  |     expect(stopLossPrice).toBeGreaterThan(minStopLossOver30Percent);
  74  |     expect(stopLossPrice).toBeCloseTo(expectedStopLoss, 2);
  75  |     expect(takeProfitPrice).toBeCloseTo(expectedTakeProfit, 2);
  76  | 
  77  |     await tradePage.submitOrder();
  78  | 
  79  |     const errorBanner = page.getByTestId('notification-box-description').first();
  80  |     const hasErrorBanner = await errorBanner
  81  |       .waitFor({ state: 'visible', timeout: 3000 })
  82  |       .then(() => true)
  83  |       .catch(() => false);
  84  | 
  85  |     if (hasErrorBanner) {
  86  |       const errText = await errorBanner.innerText();
  87  |       throw new Error(`Order rejected on submit: ${errText}`);
  88  |     }
  89  | 
  90  |     await confirmationPage.waitForModalVisible();
  91  |     const modalStopLossPrice = await confirmationPage.getStopLossPrice();
  92  |     const modalTakeProfitPrice = await confirmationPage.getTakeProfitPrice();
  93  | 
  94  |     expect(modalStopLossPrice).toBeGreaterThan(minStopLossOver30Percent);
  95  |     expect(modalStopLossPrice).toBeCloseTo(stopLossPrice, 2);
  96  |     expect(modalTakeProfitPrice).toBeCloseTo(takeProfitPrice, 2);
  97  | 
  98  |     await confirmationPage.confirmOrder();
  99  |     await page.waitForTimeout(5000);
  100 |   });
  101 | 
  102 |   test('Order Type STOP LIMIT - Price 120% Last Price, Stop Limit Price 60% Last Price, SL 30% Last Price, TP 150% Last Price', async ({
  103 |     page,
  104 |   }) => {
  105 |     const tradePage = new TradePageBuy(page);
  106 |     const confirmationPage = new OrderConfirmationPage(page);
  107 | 
  108 |     await tradePage.selectSide('SELL');
  109 |     await tradePage.selectOrderType('Stop Limit');
  110 | 
  111 |     await tradePage.setUnits(500);
  112 |     await expect(page.getByTestId('trade-input-volume')).toHaveValue('500');
  113 | 
  114 |     const lastPrice = await tradePage.getLastPrice();
  115 |     expect(lastPrice).toBeGreaterThan(0);
  116 | 
  117 |     const decimals = 3;
  118 |     const expectedOrderPrice = Number((lastPrice * 1.2).toFixed(decimals));
  119 |     const expectedStopLimitPrice = Number((lastPrice * 0.6).toFixed(decimals));
  120 |     const expectedStopLoss = Number((lastPrice * 0.3).toFixed(decimals));
  121 |     const expectedTakeProfit = Number((lastPrice * 1.5).toFixed(decimals));
  122 | 
  123 |     await tradePage.setOrderPrice(expectedOrderPrice);
  124 |     await tradePage.setStopLimitPrice(expectedStopLimitPrice);
  125 |     await tradePage.setStopLossPrice(expectedStopLoss);
  126 |     await tradePage.setTakeProfitPrice(expectedTakeProfit);
  127 | 
  128 |     const actualOrderPrice = await tradePage.getOrderPrice();
  129 |     const actualStopLimitPrice = await tradePage.getStopLimitPrice();
  130 |     const actualStopLossPrice = await tradePage.getStopLossPrice();
  131 |     const actualTakeProfitPrice = await tradePage.getTakeProfitPrice();
  132 | 
  133 |     expect(actualOrderPrice).toBeCloseTo(expectedOrderPrice, 2);
  134 |     expect(actualStopLimitPrice).toBeCloseTo(expectedStopLimitPrice, 2);
  135 |     expect(actualStopLossPrice).toBeCloseTo(expectedStopLoss, 2);
```