# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: testcase2_SELL.spec.ts >> Login & TradePage scenarios - SELL >> Order Type STOP LIMIT - SELL Price 90% Last Price, Stop Limit 70% Price, SL > 20% Price, TP < Price
- Location: tests\testcase2_SELL.spec.ts:83:3

# Error details

```
Error: expect(locator).toBeHidden() failed

Locator:  getByText(/Take Profit must be less than price\./i)
Expected: hidden
Received: visible
Timeout:  5000ms

Call log:
  - Expect "toBeHidden" getByText(/Take Profit must be less than price\./i) with timeout 5000ms
  - waiting for getByText(/Take Profit must be less than price\./i)
    14 × locator resolved to <div class="sc-231bab4a-0 lgMIDW sc-7d290bb6-0 jmAhaX">Take Profit must be less than price.</div>
       - unexpected value "visible"

```

```yaml
- text: Take Profit must be less than price.
```

# Test source

```ts
  36  |       timeout: 10000,
  37  |     });
  38  | 
  39  |     await tradePage.setUnits(500);
  40  |     await expect(page.getByTestId('trade-input-volume')).toHaveValue('500');
  41  | 
  42  |     await expect
  43  |       .poll(async () => await tradePage.getLastPrice(), { timeout: 15000 })
  44  |       .toBeGreaterThan(0);
  45  |     const lastPrice = await tradePage.getLastPrice();
  46  | 
  47  |     // For SELL STOP: Stop Price below Last Price, SL > Price, TP < Price
  48  |     const expectedStopPrice = Number((lastPrice * 0.8).toFixed(5));
  49  |     const stopPriceInput = page.locator('input[name="price"], input[placeholder="$"]').first();
  50  |     await stopPriceInput.fill(String(expectedStopPrice));
  51  |     await expect(stopPriceInput).toHaveValue(String(expectedStopPrice));
  52  | 
  53  |     const minStopLossAbovePrice = Number((expectedStopPrice * 1.3).toFixed(5));
  54  |     const expectedStopLoss = Number((expectedStopPrice * 1.35).toFixed(5));
  55  |     const expectedTakeProfit = Number((expectedStopPrice * 0.95).toFixed(5));
  56  | 
  57  |     await tradePage.setStopLossPrice(expectedStopLoss);
  58  |     await tradePage.setTakeProfitPrice(expectedTakeProfit);
  59  | 
  60  |     const stopLossPrice = await tradePage.getStopLossPrice();
  61  |     const takeProfitPrice = await tradePage.getTakeProfitPrice();
  62  | 
  63  |     expect(stopLossPrice).toBeGreaterThan(minStopLossAbovePrice);
  64  |     expect(stopLossPrice).toBeGreaterThan(expectedStopPrice);
  65  |     expect(takeProfitPrice).toBeLessThan(expectedStopPrice);
  66  |     expect(stopLossPrice).toBeCloseTo(expectedStopLoss, 2);
  67  |     expect(takeProfitPrice).toBeCloseTo(expectedTakeProfit, 2);
  68  | 
  69  |     await tradePage.submitOrder();
  70  | 
  71  |     await confirmationPage.waitForModalVisible();
  72  |     const modalStopLossPrice = await confirmationPage.getStopLossPrice();
  73  |     const modalTakeProfitPrice = await confirmationPage.getTakeProfitPrice();
  74  | 
  75  |     expect(modalStopLossPrice).toBeGreaterThan(minStopLossAbovePrice);
  76  |     expect(modalStopLossPrice).toBeCloseTo(stopLossPrice, 2);
  77  |     expect(modalTakeProfitPrice).toBeCloseTo(takeProfitPrice, 2);
  78  | 
  79  |     await confirmationPage.confirmOrder();
  80  |     await page.waitForTimeout(5000);
  81  |   });
  82  | 
  83  |   test('Order Type STOP LIMIT - SELL Price 90% Last Price, Stop Limit 70% Price, SL > 20% Price, TP < Price', async ({
  84  |     page,
  85  |   }) => {
  86  |     const tradePage = new TradePageBuy(page);
  87  |     const confirmationPage = new OrderConfirmationPage(page);
  88  | 
  89  |     await tradePage.selectOrderType('Stop Limit');
  90  | 
  91  |     // Select SELL only after choosing Order Type so the form does not revert to BUY
  92  |     await tradePage.selectSide('SELL');
  93  |     await expect(page.getByRole('button', { name: /place sell order/i })).toBeVisible({
  94  |       timeout: 10000,
  95  |     });
  96  | 
  97  |     await tradePage.setUnits(500);
  98  |     await expect(page.getByTestId('trade-input-volume')).toHaveValue('500');
  99  | 
  100 |     await expect
  101 |       .poll(async () => await tradePage.getLastPrice(), { timeout: 15000 })
  102 |       .toBeGreaterThan(0);
  103 | 
  104 |     await page.waitForTimeout(1000);
  105 |     const lastPrice = await tradePage.getLastPrice();
  106 |     const decimals = lastPrice < 10 ? 4 : 3;
  107 | 
  108 |     // Price = 90% of Last Price
  109 |     const expectedOrderPrice = Number((lastPrice * 0.9).toFixed(decimals));
  110 |     // Stop Limit Price = 70% of Price
  111 |     const expectedStopLimitPrice = Number((expectedOrderPrice * 0.7).toFixed(decimals));
  112 |     // Stop Loss > 20% above Price (e.g. 25% above Price -> 1.25 * expectedOrderPrice)
  113 |     const minStopLossOver20Percent = Number((expectedOrderPrice * 1.2).toFixed(decimals));
  114 |     const expectedStopLoss = Number((expectedOrderPrice * 1.25).toFixed(decimals));
  115 |     // Take Profit below Price for SELL order (e.g. 80% of Price -> 0.80 * expectedOrderPrice)
  116 |     const expectedTakeProfit = Number((expectedOrderPrice * 0.8).toFixed(decimals));
  117 | 
  118 |     await tradePage.setOrderPrice(expectedOrderPrice);
  119 |     await tradePage.setStopLimitPrice(expectedStopLimitPrice);
  120 |     await tradePage.setStopLossPrice(expectedStopLoss);
  121 |     await tradePage.setTakeProfitPrice(expectedTakeProfit);
  122 | 
  123 |     const actualOrderPrice = await tradePage.getOrderPrice();
  124 |     const actualStopLimitPrice = await tradePage.getStopLimitPrice();
  125 |     const actualStopLossPrice = await tradePage.getStopLossPrice();
  126 |     const actualTakeProfitPrice = await tradePage.getTakeProfitPrice();
  127 | 
  128 |     expect(actualOrderPrice).toBeCloseTo(expectedOrderPrice, 2);
  129 |     expect(actualStopLimitPrice).toBeCloseTo(expectedStopLimitPrice, 2);
  130 |     expect(actualStopLossPrice).toBeGreaterThan(minStopLossOver20Percent);
  131 |     expect(actualTakeProfitPrice).toBeLessThan(actualOrderPrice);
  132 |     expect(actualStopLossPrice).toBeCloseTo(expectedStopLoss, 2);
  133 |     expect(actualTakeProfitPrice).toBeCloseTo(expectedTakeProfit, 2);
  134 | 
  135 |     // Ensure no inline validation error appears on Take Profit
> 136 |     await expect(page.getByText(/Take Profit must be less than price\./i)).toBeHidden();
      |                                                                            ^ Error: expect(locator).toBeHidden() failed
  137 | 
  138 |     // Click Place Sell Order
  139 |     await tradePage.submitOrder();
  140 | 
  141 |     const errorBanner = page.getByTestId('notification-box-description').first();
  142 |     const rejectedBeforeModal = await errorBanner
  143 |       .waitFor({ state: 'visible', timeout: 2500 })
  144 |       .then(() => true)
  145 |       .catch(() => false);
  146 | 
  147 |     if (rejectedBeforeModal) {
  148 |       const errText = await errorBanner.innerText();
  149 |       throw new Error(
  150 |         `Order rejected before modal (lastPrice=${lastPrice}, price=${expectedOrderPrice}, limit=${expectedStopLimitPrice}, sl=${expectedStopLoss}, tp=${expectedTakeProfit}): ${errText}`
  151 |       );
  152 |     }
  153 | 
  154 |     await confirmationPage.waitForModalVisible();
  155 |     const modalStopLossPrice = await confirmationPage.getStopLossPrice();
  156 |     const modalTakeProfitPrice = await confirmationPage.getTakeProfitPrice();
  157 | 
  158 |     expect(modalStopLossPrice).toBeGreaterThan(minStopLossOver20Percent);
  159 |     expect(modalTakeProfitPrice).toBeLessThan(actualOrderPrice);
  160 |     expect(modalStopLossPrice).toBeCloseTo(actualStopLossPrice, 2);
  161 |     expect(modalTakeProfitPrice).toBeCloseTo(actualTakeProfitPrice, 2);
  162 | 
  163 |     await confirmationPage.confirmOrder();
  164 | 
  165 |     const rejectedAfterConfirm = await errorBanner
  166 |       .waitFor({ state: 'visible', timeout: 4000 })
  167 |       .then(() => true)
  168 |       .catch(() => false);
  169 | 
  170 |     if (rejectedAfterConfirm) {
  171 |       const errText = await errorBanner.innerText();
  172 |       throw new Error(
  173 |         `Order rejected after confirm (lastPrice=${lastPrice}, price=${expectedOrderPrice}, limit=${expectedStopLimitPrice}, sl=${expectedStopLoss}, tp=${expectedTakeProfit}): ${errText}`
  174 |       );
  175 |     }
  176 | 
  177 |     const confirmBtn = page.getByTestId('trade-confirmation-button-confirm');
  178 |     await expect(confirmBtn).toBeHidden({ timeout: 15000 }).catch(() => {});
  179 | 
  180 |     await page.waitForTimeout(3000);
  181 |   });
  182 | 
  183 |   test('Order Type STOP LIMIT - SELL verify Stop Loss and Stop Limit Price match when set equal', async ({
  184 |     page,
  185 |   }) => {
  186 |     const tradePage = new TradePageBuy(page);
  187 | 
  188 |     await tradePage.selectOrderType('Stop Limit');
  189 | 
  190 |     // Select SELL only after choosing Order Type so the form does not revert to BUY
  191 |     await tradePage.selectSide('SELL');
  192 |     await expect(page.getByRole('button', { name: /place sell order/i })).toBeVisible({
  193 |       timeout: 10000,
  194 |     });
  195 | 
  196 |     await tradePage.setUnits(500);
  197 |     await expect(page.getByTestId('trade-input-volume')).toHaveValue('500');
  198 | 
  199 |     await expect
  200 |       .poll(async () => await tradePage.getLastPrice(), { timeout: 15000 })
  201 |       .toBeGreaterThan(0);
  202 |     const lastPrice = await tradePage.getLastPrice();
  203 | 
  204 |     const decimals = 3;
  205 |     const expectedOrderPrice = Number((lastPrice * 1.02).toFixed(decimals));
  206 |     const equalPriceValue = Number((expectedOrderPrice * 1.03).toFixed(decimals));
  207 | 
  208 |     await tradePage.setOrderPrice(expectedOrderPrice);
  209 |     await tradePage.setStopLimitPrice(equalPriceValue);
  210 |     await tradePage.setStopLossPrice(equalPriceValue);
  211 | 
  212 |     const actualStopLimitPrice = await tradePage.getStopLimitPrice();
  213 |     const actualStopLossPrice = await tradePage.getStopLossPrice();
  214 |     expect(actualStopLossPrice).toBeCloseTo(actualStopLimitPrice, 2);
  215 |   });
  216 | 
  217 |   test('Order Type STOP LIMIT - SELL verify "Invalid Price submitted." notification after order confirmation', async ({
  218 |     page,
  219 |   }) => {
  220 |     const tradePage = new TradePageBuy(page);
  221 |     const confirmationPage = new OrderConfirmationPage(page);
  222 | 
  223 |     await tradePage.selectOrderType('Stop Limit');
  224 | 
  225 |     // Select SELL only after choosing Order Type so the form does not revert to BUY
  226 |     await tradePage.selectSide('SELL');
  227 |     await expect(page.getByRole('button', { name: /place sell order/i })).toBeVisible({
  228 |       timeout: 10000,
  229 |     });
  230 | 
  231 |     await tradePage.setUnits(500);
  232 |     await expect(page.getByTestId('trade-input-volume')).toHaveValue('500');
  233 | 
  234 |     await expect
  235 |       .poll(async () => await tradePage.getLastPrice(), { timeout: 15000 })
  236 |       .toBeGreaterThan(0);
```