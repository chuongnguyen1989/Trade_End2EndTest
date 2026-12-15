import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { TradePageBuy } from '../pages/TradePageBuy';
import { OrderConfirmationPage } from '../pages/OrderConfirmation';

test.setTimeout(120000);

const LOGIN_URL = 'https://aqxtrader.aquariux.com/web/login';
const POINT_SIZE = 0.00001;

// ORDER TYPE: MARKET, LIMIT ONLY

test.describe('Login & TradePage scenarios click to buy tab', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(LOGIN_URL);
    const loginPage = new LoginPage(page);
    await loginPage.loginvalidUser();
    await expect(page).toHaveURL(/\/web\/trade/);
  });

  test('Set Units input on TradePage', async ({ page }) => {
    const tradePage = new TradePageBuy(page);

    await tradePage.selectSymbol('EURAUD');

    await tradePage.setUnits(1);
    await expect(page.getByTestId('trade-input-volume')).toHaveValue('1');
    await expect(page.getByText(/Minimum unit is \d+\./)).toBeVisible();

    await tradePage.setUnits(1000);
    await expect(page.getByTestId('trade-input-volume')).toHaveValue('1000');
    await expect(page.getByText(/Minimum unit is \d+\./)).toBeHidden();
  });

  test('Set Stop Loss price and calculate points', async ({ page }) => {
    const tradePage = new TradePageBuy(page);
    const pointSize = 0.00001;

    await tradePage.selectSide('BUY');
    const entryPrice = await tradePage.getLastPrice();

    await tradePage.setStopLossPrice('1.60000');
    const slPrice = await tradePage.getStopLossPrice();
    const calculatedPoints = tradePage.calculateSlPoints('BUY', entryPrice, slPrice, pointSize);

    expect(slPrice).toBe(1.6);
    expect(calculatedPoints).toBeGreaterThan(0);
    await page.waitForTimeout(5000);
  });

  test('Compare Last Price with TP, set double Last Price, and calculate takeProfitPoint', async ({ page }) => {
    const tradePage = new TradePageBuy(page);
    const pointSize = 0.00001;

    await tradePage.selectSymbol('EURAUD');
    await expect(page.locator('div').filter({ hasText: /^EURAUD$/ }).first()).toBeVisible();
    await expect.poll(async () => {
      const text = await tradePage.getLastPriceText();
      return Number(text);
    }, { timeout: 20000 }).toBeGreaterThan(0);

    const { lastPrice, tpPrice, comparison, takeProfitPoint } =
      await tradePage.setDoubleLastPriceTpAndCalcPoints(pointSize);

    expect(lastPrice).toBeGreaterThan(0);
    expect(tpPrice).toBeGreaterThan(lastPrice);
    expect(comparison).toBe('TP_HIGHER');
    expect(takeProfitPoint).toBe(Math.round(Math.abs(tpPrice - lastPrice) / pointSize));
    await page.waitForTimeout(5000);
  });

  test('Input Units 10000, Stop Loss 10% of Last Price, and Take Profit double Last Price ORDER TYPE: MARKET', async ({ page }) => {
    const tradePage = new TradePageBuy(page);
    const confirmationPage = new OrderConfirmationPage(page);

    await tradePage.selectSymbol('EURAUD');
    await expect(page.getByText('EURAUD').first()).toBeVisible();

    const { units, lastPrice, stopLossPrice, takeProfitPrice, takeProfitPoint } =
      await tradePage.configureOrderWithSl10PercentAndDoubleTp('BUY', '10000', POINT_SIZE);

    const expectedStopLoss = Number((lastPrice * 0.9).toFixed(5));
    const expectedTakeProfit = Number((lastPrice * 2).toFixed(5));

    expect(units).toBe('10000');
    expect(lastPrice).toBeGreaterThan(0);
    expect(stopLossPrice).toBeCloseTo(expectedStopLoss, 2);
    expect(takeProfitPrice).toBeCloseTo(expectedTakeProfit, 2);
    expect(takeProfitPoint).toBe(Math.round(Math.abs(takeProfitPrice - lastPrice) / POINT_SIZE));

    await tradePage.submitOrder();

    await confirmationPage.waitForModalVisible();
    const modalStopLossPrice = await confirmationPage.getStopLossPrice();
    const modalTakeProfitPrice = await confirmationPage.getTakeProfitPrice();

    expect(modalStopLossPrice).toBeCloseTo(stopLossPrice, 2);
    expect(modalTakeProfitPrice).toBeCloseTo(takeProfitPrice, 2);

    await confirmationPage.confirmOrder();
    await page.waitForTimeout(5000);
  });

  test('Place BUY Limit order with Units 10000, SL 10%, and TP double price, ORDER TYPE: LIMIT', async ({ page }) => {
    const tradePage = new TradePageBuy(page);
    const confirmationPage = new OrderConfirmationPage(page);

    await tradePage.selectSymbol('EURAUD');
    await expect(page.locator('div').filter({ hasText: /^EURAUD$/ }).first()).toBeVisible();

    await tradePage.selectSide('BUY');

    const orderTypeDropdown = page.getByTestId('trade-dropdown-order-type');
    await orderTypeDropdown.click();
    await page.getByRole('option', { name: /^limit$/i }).or(page.getByText('Limit', { exact: true }).last()).click();
    await expect(orderTypeDropdown).toContainText(/limit/i);

    const lastPrice = await tradePage.getLastPrice();
    const limitPrice = Number((lastPrice * 0.99).toFixed(5));
    const limitPriceInput = page.locator('input[name="price"], input[placeholder="$"]').first();
    await limitPriceInput.fill(String(limitPrice));
    await expect(limitPriceInput).toHaveValue(String(limitPrice));

    await tradePage.setUnits('10000');
    await expect(page.getByTestId('trade-input-volume')).toHaveValue('10000');

    const expectedStopLoss = Number((limitPrice * 0.9).toFixed(5));
    const expectedTakeProfit = Number((limitPrice * 2).toFixed(5));

    await tradePage.setStopLossPrice(expectedStopLoss);
    await tradePage.setTakeProfitPrice(expectedTakeProfit);

    const stopLossPrice = await tradePage.getStopLossPrice();
    const takeProfitPrice = await tradePage.getTakeProfitPrice();

    expect(stopLossPrice).toBeCloseTo(expectedStopLoss, 2);
    expect(takeProfitPrice).toBeCloseTo(expectedTakeProfit, 2);

    await tradePage.submitOrder();

    await confirmationPage.waitForModalVisible();
    const modalStopLossPrice = await confirmationPage.getStopLossPrice();
    const modalTakeProfitPrice = await confirmationPage.getTakeProfitPrice();

    expect(modalStopLossPrice).toBeCloseTo(stopLossPrice, 2);
    expect(modalTakeProfitPrice).toBeCloseTo(takeProfitPrice, 2);

    await confirmationPage.confirmOrder();
    await page.waitForTimeout(5000);
  });
});