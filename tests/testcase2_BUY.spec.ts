import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { TradePageBuy } from '../pages/TradePageBuy';
import { OrderConfirmationPage } from '../pages/OrderConfirmation';

test.setTimeout(120000);

const LOGIN_URL = 'https://aqxtrader.aquariux.com/web/login';

test.describe('Login & TradePage scenarios', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(LOGIN_URL);
    const loginPage = new LoginPage(page);
    await loginPage.loginvalidUser();
    await expect(page).toHaveURL(/\/web\/trade/);
  });

  test('Order Type STOP - Units 500, Price 50, SL 10% of Last Price, TP > 50% of Last Price', async ({
    page,
  }) => {
    const tradePage = new TradePageBuy(page);
    const confirmationPage = new OrderConfirmationPage(page);

    await tradePage.selectSide('BUY');

    const orderTypeDropdown = page.getByTestId('trade-dropdown-order-type');
    await orderTypeDropdown.click();
    await page
      .getByRole('option', { name: /^stop$/i })
      .or(page.getByText(/^stop$/i).last())
      .click();
    await expect(orderTypeDropdown).toContainText(/^stop$/i);

    await tradePage.setUnits(500);
    await expect(page.getByTestId('trade-input-volume')).toHaveValue('500');

    const stopPriceInput = page.locator('input[name="price"], input[placeholder="$"]').first();
    await stopPriceInput.fill('50');

    const lastPrice = await tradePage.getLastPrice();
    expect(lastPrice).toBeGreaterThan(0);

    const expectedStopLoss = Number((lastPrice * 0.1).toFixed(5));
    const minTakeProfitOver50Percent = Number((lastPrice * 1.5).toFixed(5));
    const expectedTakeProfit = Number((lastPrice * 1.6).toFixed(5));

    await tradePage.setStopLossPrice(expectedStopLoss);
    await tradePage.setTakeProfitPrice(expectedTakeProfit);

    const stopLossPrice = await tradePage.getStopLossPrice();
    const takeProfitPrice = await tradePage.getTakeProfitPrice();

    expect(stopLossPrice).toBeCloseTo(expectedStopLoss, 2);
    expect(takeProfitPrice).toBeGreaterThan(minTakeProfitOver50Percent);
    expect(takeProfitPrice).toBeCloseTo(expectedTakeProfit, 2);

    await tradePage.submitOrder();

    await confirmationPage.waitForModalVisible();
    const modalStopLossPrice = await confirmationPage.getStopLossPrice();
    const modalTakeProfitPrice = await confirmationPage.getTakeProfitPrice();

    expect(modalStopLossPrice).toBeCloseTo(stopLossPrice, 2);
    expect(modalTakeProfitPrice).toBeGreaterThan(minTakeProfitOver50Percent);
    expect(modalTakeProfitPrice).toBeCloseTo(takeProfitPrice, 2);

    await confirmationPage.confirmOrder();
    await page.waitForTimeout(5000);
  });

  test('Order Type STOP LIMIT - Price 120% Last Price, Stop Limit Price 60% Last Price, SL 30% Last Price, TP 150% Last Price', async ({
    page,
  }) => {
    const tradePage = new TradePageBuy(page);
    const confirmationPage = new OrderConfirmationPage(page);

    await tradePage.selectSide('BUY');
    await tradePage.selectOrderType('Stop Limit');

    await tradePage.setUnits(500);
    await expect(page.getByTestId('trade-input-volume')).toHaveValue('500');

    const lastPrice = await tradePage.getLastPrice();
    expect(lastPrice).toBeGreaterThan(0);

    const decimals = 3;
    const expectedOrderPrice = Number((lastPrice * 1.2).toFixed(decimals));
    const expectedStopLimitPrice = Number((lastPrice * 0.6).toFixed(decimals));
    const expectedStopLoss = Number((lastPrice * 0.3).toFixed(decimals));
    const expectedTakeProfit = Number((lastPrice * 1.5).toFixed(decimals));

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

    // Click Place Buy Order
    await tradePage.submitOrder();

    await confirmationPage.waitForModalVisible();
    const modalStopLossPrice = await confirmationPage.getStopLossPrice();
    const modalTakeProfitPrice = await confirmationPage.getTakeProfitPrice();

    expect(modalStopLossPrice).toBeCloseTo(actualStopLossPrice, 2);
    expect(modalTakeProfitPrice).toBeCloseTo(actualTakeProfitPrice, 2);

    await confirmationPage.confirmOrder();
    await page.waitForTimeout(5000);
  });

  test('Order Type STOP LIMIT - Verify "Stop Loss must be less than price." when Stop Limit Price equals Stop Loss Price', async ({
    page,
  }) => {
    const tradePage = new TradePageBuy(page);

    await tradePage.selectSide('BUY');
    await tradePage.selectOrderType('Stop Limit');

    await tradePage.setUnits(500);
    await expect(page.getByTestId('trade-input-volume')).toHaveValue('500');

    const lastPrice = await tradePage.getLastPrice();
    expect(lastPrice).toBeGreaterThan(0);

    const decimals = 3;
    const expectedOrderPrice = Number((lastPrice * 0.95).toFixed(decimals));
    const equalPriceValue = Number((lastPrice * 0.5).toFixed(decimals)); // or fixed 20.000 as in the screenshot

    await tradePage.setOrderPrice(expectedOrderPrice);
    await tradePage.setStopLimitPrice(equalPriceValue);
    await tradePage.setStopLossPrice(equalPriceValue);

    const actualStopLimitPrice = await tradePage.getStopLimitPrice();
    const actualStopLossPrice = await tradePage.getStopLossPrice();
    expect(actualStopLossPrice).toBeCloseTo(actualStopLimitPrice, 2);

    // Verify the error message "Stop Loss must be less than price." is displayed
    const slErrorMessage = page.getByText('Stop Loss must be less than price.', { exact: true });
    await expect(slErrorMessage).toBeVisible();
  });

  test('Order Type STOP LIMIT - Price 90% Last Price, Stop Limit Price 60% Last Price, SL 30% Last Price, TP 150% Last Price then error message appears', async ({
    page,
  }) => {
    const tradePage = new TradePageBuy(page);
    const confirmationPage = new OrderConfirmationPage(page);

    await tradePage.selectSide('BUY');
    await tradePage.selectOrderType('Stop Limit');

    await tradePage.setUnits(500);
    await expect(page.getByTestId('trade-input-volume')).toHaveValue('500');

    const lastPrice = await tradePage.getLastPrice();
    expect(lastPrice).toBeGreaterThan(0);

    const decimals = 3;
    const expectedOrderPrice = Number((lastPrice * 0.9).toFixed(decimals));
    const expectedStopLimitPrice = Number((lastPrice * 0.6).toFixed(decimals));
    const expectedStopLoss = Number((lastPrice * 0.3).toFixed(decimals));
    const expectedTakeProfit = Number((lastPrice * 1.5).toFixed(decimals));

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

    // Click Place Buy Order and confirm on the modal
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