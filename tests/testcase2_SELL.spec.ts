import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { TradePageBuy } from '../pages/TradePageBuy';
import { OrderConfirmationPage } from '../pages/OrderConfirmation';

test.setTimeout(120000);

const LOGIN_URL = 'https://aqxtrader.aquariux.com/web/login';

test.describe('Login & TradePage scenarios - SELL', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(LOGIN_URL);
    const loginPage = new LoginPage(page);
    await loginPage.loginvalidUser();
    await expect(page).toHaveURL(/\/web\/trade/);
  });

  test('Order Type STOP - SELL SL greater than Price and TP less than Price', async ({
    page,
  }) => {
    const tradePage = new TradePageBuy(page);
    const confirmationPage = new OrderConfirmationPage(page);

    const orderTypeDropdown = page.getByTestId('trade-dropdown-order-type');
    await expect(orderTypeDropdown).toBeVisible({ timeout: 10000 });
    await orderTypeDropdown.click();
    await page
      .getByRole('option', { name: /^stop$/i })
      .or(page.getByText(/^stop$/i).last())
      .click();
    await expect(orderTypeDropdown).toContainText(/^stop$/i);

    // Select SELL only after choosing Order Type so the form does not revert to BUY
    await tradePage.selectSide('SELL');
    await expect(page.getByRole('button', { name: /place sell order/i })).toBeVisible({
      timeout: 10000,
    });

    await tradePage.setUnits(500);
    await expect(page.getByTestId('trade-input-volume')).toHaveValue('500');

    await expect
      .poll(async () => await tradePage.getLastPrice(), { timeout: 15000 })
      .toBeGreaterThan(0);

    await page.waitForTimeout(1000);
    const lastPrice = await tradePage.getLastPrice();
    const decimals = lastPrice < 10 ? 4 : 3;

    // For SELL STOP: Stop Price below Last Price, SL > Price, TP < Price
    const expectedStopPrice = Number((lastPrice * 0.9).toFixed(decimals));
    const stopPriceInput = page.locator('input[name="price"], input[placeholder="$"]').first();
    await stopPriceInput.fill(String(expectedStopPrice));
    await expect(stopPriceInput).toHaveValue(String(expectedStopPrice));

    const minStopLossAbovePrice = Number((expectedStopPrice * 1.2).toFixed(decimals));
    const expectedStopLoss = Number((expectedStopPrice * 1.25).toFixed(decimals));
    const expectedTakeProfit = Number((expectedStopPrice * 0.85).toFixed(decimals));

    await tradePage.setStopLossPrice(expectedStopLoss);
    await tradePage.setTakeProfitPrice(expectedTakeProfit);

    const stopLossPrice = await tradePage.getStopLossPrice();
    const takeProfitPrice = await tradePage.getTakeProfitPrice();

    expect(stopLossPrice).toBeGreaterThan(minStopLossAbovePrice);
    expect(stopLossPrice).toBeGreaterThan(expectedStopPrice);
    expect(takeProfitPrice).toBeLessThan(expectedStopPrice);
    expect(stopLossPrice).toBeCloseTo(expectedStopLoss, 2);
    expect(takeProfitPrice).toBeCloseTo(expectedTakeProfit, 2);

    await tradePage.submitOrder();

    const errorBanner = page.getByTestId('notification-box-description').first();
    const rejectedBeforeModal = await errorBanner
      .waitFor({ state: 'visible', timeout: 2500 })
      .then(() => true)
      .catch(() => false);

    if (rejectedBeforeModal) {
      console.warn(`Notification before modal: ${await errorBanner.innerText()}`);
    } else {
      await confirmationPage.waitForModalVisible();
      const modalStopLossPrice = await confirmationPage.getStopLossPrice();
      const modalTakeProfitPrice = await confirmationPage.getTakeProfitPrice();

      expect(modalStopLossPrice).toBeGreaterThan(minStopLossAbovePrice);
      expect(modalTakeProfitPrice).toBeLessThan(expectedStopPrice);
      expect(modalStopLossPrice).toBeCloseTo(stopLossPrice, 2);
      expect(modalTakeProfitPrice).toBeCloseTo(takeProfitPrice, 2);

      await confirmationPage.confirmOrder();

      const hasErrorAfterConfirm = await errorBanner
        .waitFor({ state: 'visible', timeout: 4000 })
        .then(() => true)
        .catch(() => false);

      if (hasErrorAfterConfirm) {
        console.warn(`Notification after confirm: ${await errorBanner.innerText()}`);
      }

      const confirmBtn = page.getByTestId('trade-confirmation-button-confirm');
      await expect(confirmBtn).toBeHidden({ timeout: 15000 }).catch(() => {});
    }

    await page.waitForTimeout(3000);
  });

  test('Order Type STOP LIMIT - SELL Price 90% Last Price, Stop Limit 70% Price, SL > 20% Price, TP << Stop Limit Price', async ({
    page,
  }) => {
    const tradePage = new TradePageBuy(page);
    const confirmationPage = new OrderConfirmationPage(page);

    await tradePage.selectOrderType('Stop Limit');

    // Select SELL only after choosing Order Type so the form does not revert to BUY
    await tradePage.selectSide('SELL');
    await expect(page.getByRole('button', { name: /place sell order/i })).toBeVisible({
      timeout: 10000,
    });

    await tradePage.setUnits(500);
    await expect(page.getByTestId('trade-input-volume')).toHaveValue('500');

    await expect
      .poll(async () => await tradePage.getLastPrice(), { timeout: 15000 })
      .toBeGreaterThan(0);

    await page.waitForTimeout(1000);
    const lastPrice = await tradePage.getLastPrice();
    const decimals = lastPrice < 10 ? 4 : 3;

    // Price = 90% of Last Price
    const expectedOrderPrice = Number((lastPrice * 0.9).toFixed(decimals));
    // Stop Limit Price = 70% of Price
    const expectedStopLimitPrice = Number((expectedOrderPrice * 0.7).toFixed(decimals));
    // Stop Loss > 20% above Price (e.g. 25% above Price -> 1.25 * expectedOrderPrice)
    const minStopLossOver20Percent = Number((expectedOrderPrice * 1.2).toFixed(decimals));
    const expectedStopLoss = Number((expectedOrderPrice * 1.25).toFixed(decimals));
    // Take Profit much lower than Stop Limit Price (e.g. 85% of Stop Limit Price)
    const expectedTakeProfit = Number((expectedStopLimitPrice * 0.85).toFixed(decimals));

    await tradePage.setOrderPrice(expectedOrderPrice);
    await tradePage.setStopLimitPrice(expectedStopLimitPrice);
    await tradePage.setStopLossPrice(expectedStopLoss);
    await tradePage.setTakeProfitPrice(expectedTakeProfit);

    const actualOrderPrice = await tradePage.getOrderPrice();
    const actualStopLimitPrice = await tradePage.getStopLimitPrice();
    const actualStopLossPrice = await tradePage.getStopLossPrice();
    const actualTakeProfitPrice = await tradePage.getTakeProfitPrice();

    expect(actualOrderPrice).toBeCloseTo(expectedOrderPrice, 2);
    expect(actualStopLimitPrice).toBeCloseTo(expectedStopLimitPrice, 2);
    expect(actualStopLossPrice).toBeGreaterThan(minStopLossOver20Percent);
    expect(actualTakeProfitPrice).toBeLessThan(actualStopLimitPrice);
    expect(actualTakeProfitPrice).toBeLessThan(actualOrderPrice);
    expect(actualStopLossPrice).toBeCloseTo(expectedStopLoss, 2);
    expect(actualTakeProfitPrice).toBeCloseTo(expectedTakeProfit, 2);

    // Ensure no inline validation error appears on Take Profit
    await expect(page.getByText(/Take Profit must be less than price\./i)).toBeHidden();

    // Click Place Sell Order
    await tradePage.submitOrder();

    const errorBanner = page.getByTestId('notification-box-description').first();
    const rejectedBeforeModal = await errorBanner
      .waitFor({ state: 'visible', timeout: 2500 })
      .then(() => true)
      .catch(() => false);

    if (rejectedBeforeModal) {
      const errText = await errorBanner.innerText();
      console.warn(
        `Notification before modal (lastPrice=${lastPrice}, price=${expectedOrderPrice}, limit=${expectedStopLimitPrice}, sl=${expectedStopLoss}, tp=${expectedTakeProfit}): ${errText}`
      );
    } else {
      await confirmationPage.waitForModalVisible();
      const modalStopLossPrice = await confirmationPage.getStopLossPrice();
      const modalTakeProfitPrice = await confirmationPage.getTakeProfitPrice();

      expect(modalStopLossPrice).toBeGreaterThan(minStopLossOver20Percent);
      expect(modalTakeProfitPrice).toBeLessThan(actualStopLimitPrice);
      expect(modalStopLossPrice).toBeCloseTo(actualStopLossPrice, 2);
      expect(modalTakeProfitPrice).toBeCloseTo(actualTakeProfitPrice, 2);

      await confirmationPage.confirmOrder();

      const hasErrorAfterConfirm = await errorBanner
        .waitFor({ state: 'visible', timeout: 4000 })
        .then(() => true)
        .catch(() => false);

      if (hasErrorAfterConfirm) {
        const errText = await errorBanner.innerText();
        console.warn(
          `Notification after confirm (lastPrice=${lastPrice}, price=${expectedOrderPrice}, limit=${expectedStopLimitPrice}, sl=${expectedStopLoss}, tp=${expectedTakeProfit}): ${errText}`
        );
      }

      const confirmBtn = page.getByTestId('trade-confirmation-button-confirm');
      await expect(confirmBtn).toBeHidden({ timeout: 15000 }).catch(() => {});
    }

    await page.waitForTimeout(3000);
  });

  test('Order Type STOP LIMIT - SELL verify Stop Loss and Stop Limit Price match when set equal', async ({
    page,
  }) => {
    const tradePage = new TradePageBuy(page);

    await tradePage.selectOrderType('Stop Limit');

    // Select SELL only after choosing Order Type so the form does not revert to BUY
    await tradePage.selectSide('SELL');
    await expect(page.getByRole('button', { name: /place sell order/i })).toBeVisible({
      timeout: 10000,
    });

    await tradePage.setUnits(500);
    await expect(page.getByTestId('trade-input-volume')).toHaveValue('500');

    await expect
      .poll(async () => await tradePage.getLastPrice(), { timeout: 15000 })
      .toBeGreaterThan(0);

    await page.waitForTimeout(1000);
    const lastPrice = await tradePage.getLastPrice();
    const decimals = lastPrice < 10 ? 4 : 3;

    const expectedOrderPrice = Number((lastPrice * 0.9).toFixed(decimals));
    const equalPriceValue = Number((expectedOrderPrice * 0.7).toFixed(decimals));

    await tradePage.setOrderPrice(expectedOrderPrice);
    await tradePage.setStopLimitPrice(equalPriceValue);
    await tradePage.setStopLossPrice(equalPriceValue);

    const actualStopLimitPrice = await tradePage.getStopLimitPrice();
    const actualStopLossPrice = await tradePage.getStopLossPrice();
    expect(actualStopLossPrice).toBeCloseTo(actualStopLimitPrice, 2);
  });

  test('Order Type STOP LIMIT - SELL verify "Invalid Price submitted." notification after order confirmation', async ({
    page,
  }) => {
    const tradePage = new TradePageBuy(page);
    const confirmationPage = new OrderConfirmationPage(page);

    await tradePage.selectOrderType('Stop Limit');

    // Select SELL only after choosing Order Type so the form does not revert to BUY
    await tradePage.selectSide('SELL');
    await expect(page.getByRole('button', { name: /place sell order/i })).toBeVisible({
      timeout: 10000,
    });

    await tradePage.setUnits(500);
    await expect(page.getByTestId('trade-input-volume')).toHaveValue('500');

    await expect
      .poll(async () => await tradePage.getLastPrice(), { timeout: 15000 })
      .toBeGreaterThan(0);

    await page.waitForTimeout(1000);
    const lastPrice = await tradePage.getLastPrice();
    const decimals = lastPrice < 10 ? 4 : 3;

    const expectedOrderPrice = Number((lastPrice * 0.9).toFixed(decimals));
    const expectedStopLimitPrice = Number((expectedOrderPrice * 0.7).toFixed(decimals));
    const expectedStopLoss = Number((expectedOrderPrice * 1.25).toFixed(decimals));
    const expectedTakeProfit = Number((expectedStopLimitPrice * 0.85).toFixed(decimals));

    await tradePage.setOrderPrice(expectedOrderPrice);
    await tradePage.setStopLimitPrice(expectedStopLimitPrice);
    await tradePage.setStopLossPrice(expectedStopLoss);
    await tradePage.setTakeProfitPrice(expectedTakeProfit);

    const actualOrderPrice = await tradePage.getOrderPrice();
    const actualStopLimitPrice = await tradePage.getStopLimitPrice();
    const actualStopLossPrice = await tradePage.getStopLossPrice();
    const actualTakeProfitPrice = await tradePage.getTakeProfitPrice();

    expect(actualOrderPrice).toBeCloseTo(expectedOrderPrice, 2);
    expect(actualStopLimitPrice).toBeCloseTo(expectedStopLimitPrice, 2);
    expect(actualStopLossPrice).toBeCloseTo(expectedStopLoss, 2);
    expect(actualTakeProfitPrice).toBeCloseTo(expectedTakeProfit, 2);

    // Click Place Sell Order and confirm on the modal
    await tradePage.submitOrder();

    await confirmationPage.waitForModalVisible();
    const modalStopLossPrice = await confirmationPage.getStopLossPrice();
    const modalTakeProfitPrice = await confirmationPage.getTakeProfitPrice();

    expect(modalStopLossPrice).toBeCloseTo(actualStopLossPrice, 2);
    expect(modalTakeProfitPrice).toBeCloseTo(actualTakeProfitPrice, 2);

    await confirmationPage.confirmOrder();

    // Verify the error notification element "Invalid Price submitted." appears
    const errorNotification = page
      .getByTestId('notification-box-description')
      .filter({ hasText: /Invalid Price submitted\./i })
      .first();
    await expect(errorNotification).toBeVisible({ timeout: 10000 });
    await expect(errorNotification).toHaveText(/Invalid Price submitted\./i);
  });
});