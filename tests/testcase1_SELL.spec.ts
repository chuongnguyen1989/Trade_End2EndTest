import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { TradePageBuy } from '../pages/TradePageBuy';
import { OrderConfirmationPage } from '../pages/OrderConfirmation';

test.setTimeout(120000);

const LOGIN_URL = 'https://aqxtrader.aquariux.com/web/login';
const POINT_SIZE = 0.00001;

//ORDER TYPE: MARKET, LIMIT ONLY 

test.describe('Login & TradePage scenarios click to Sell tab', () => {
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
    const pointSize = 0.001; // Theo ảnh: "One point equals: 0.001" trên XAGUSD

    await tradePage.selectSide('SELL');
    const entryPrice = await tradePage.getLastPrice();
    expect(Number.isFinite(entryPrice)).toBeTruthy();

    // Stop Loss lớn hơn Last Price 10%
    const targetSlPrice = Number((entryPrice * 1.1).toFixed(3));
    expect(targetSlPrice).toBeGreaterThan(entryPrice * 1.1 - 0.002);

    const slInput = page.getByTestId('trade-input-stoploss-price');
    await expect(slInput).toBeVisible({ timeout: 10000 });
    await slInput.click();
    await slInput.fill(targetSlPrice.toFixed(3));

    const slPrice = await tradePage.getStopLossPrice();
    expect(slPrice).toBeCloseTo(targetSlPrice, 3);
    expect(slPrice).toBeGreaterThan(entryPrice);

    // Take Profit less than 50% of Last Price (50% of entryPrice)
    const targetTpPrice = Number((entryPrice * 0.5).toFixed(3));
    const tpInput = page.getByTestId('trade-input-takeprofit-price');
    await expect(tpInput).toBeVisible({ timeout: 10000 });
    await tpInput.click();
    await tpInput.fill(targetTpPrice.toFixed(3));

    const actualTpPrice = Number((await tpInput.inputValue()).replace(/,/g, '').trim());
    expect(Number.isFinite(actualTpPrice)).toBeTruthy();
    expect(actualTpPrice).toBeCloseTo(targetTpPrice, 3);
    expect(actualTpPrice).toBeLessThan(entryPrice * 0.5 + 0.002);
    expect(actualTpPrice).toBeLessThan(entryPrice);

    const calculatedPoints = tradePage.calculateSlPoints('SELL', entryPrice, slPrice, pointSize);
    expect(Number.isFinite(calculatedPoints)).toBeTruthy();
    expect(Math.abs(calculatedPoints)).toBeGreaterThan(0);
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

  test('Input Units 1000, Stop Loss 10% of Last Price, and Take Profit 20% Last Price ORDER TYPE: MARKET', async ({ page }) => {
  const tradePage = new TradePageBuy(page);
  const confirmationPage = new OrderConfirmationPage(page);

  await tradePage.selectSymbol('EURAUD');
  await expect(page.getByText('EURAUD').first()).toBeVisible({ timeout: 10000 });

  await tradePage.selectSide('SELL');
  await tradePage.setUnits('1000');
  expect(await tradePage.getUnits()).toBe('1000');

  const lastPrice = await tradePage.getLastPrice();
  expect(lastPrice).toBeGreaterThan(0);

  const expectedStopLoss = Number((lastPrice * 1.1).toFixed(5));
  const expectedTakeProfit = Number((lastPrice * 0.2).toFixed(5));

  await tradePage.setStopLossPrice(expectedStopLoss.toFixed(5));
  await tradePage.setTakeProfitPrice(expectedTakeProfit.toFixed(5));

  const stopLossPrice = await tradePage.getStopLossPrice();
  const takeProfitPrice = await tradePage.getTakeProfitPrice();
  const takeProfitPoint = tradePage.calculateTakeProfitPoint(lastPrice, takeProfitPrice, POINT_SIZE);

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

  test('Place SELL Limit order with Units 10000, SL > 50%, and TP 5% lower than Last Price, ORDER TYPE: LIMIT', async ({
  page,
}) => {
  const tradePage = new TradePageBuy(page);
  const confirmationPage = new OrderConfirmationPage(page);

  const symbolItem = page.locator('div').filter({ hasText: /^EURAUD$/ }).first();
  await symbolItem.scrollIntoViewIfNeeded();
  await expect(symbolItem).toBeVisible({ timeout: 15000 });
  await symbolItem.click();

  // Chờ Last Price đổi sang EURAUD (~1.66) thay vì đứng ở XAGUSD (~42+)
  await expect
    .poll(async () => await tradePage.getLastPrice(), {
      timeout: 20000,
      intervals: [500, 1000, 1500],
    })
    .toBeLessThan(10);

  await tradePage.selectSide('SELL');

  const orderTypeDropdown = page.getByTestId('trade-dropdown-order-type');
  await orderTypeDropdown.click();
  await page
    .getByRole('option', { name: /^limit$/i })
    .or(page.getByText('Limit', { exact: true }).last())
    .click();
  await expect(orderTypeDropdown).toContainText(/limit/i);

  const lastPrice = await tradePage.getLastPrice();

  // SELL Limit: đặt Limit Price cao hơn Last Price một biên nhỏ hợp lệ
  const limitPrice = Number((lastPrice * 1.005).toFixed(5));
  const limitPriceInput = page.locator('input[name="price"], input[placeholder="$"]').first();
  await limitPriceInput.click();
  await limitPriceInput.fill(String(limitPrice));
  await expect(limitPriceInput).toHaveValue(String(limitPrice));

  await tradePage.setUnits('10000');
  await expect(page.getByTestId('trade-input-volume')).toHaveValue('10000');

  // Stop Loss theo mức tính expectedStopLoss (1.2 * limitPrice)
  const expectedStopLoss = Number((limitPrice * 1.2).toFixed(5));
  await tradePage.setStopLossPrice(expectedStopLoss);
  const stopLossPrice = await tradePage.getStopLossPrice();
  expect(stopLossPrice).toBeGreaterThanOrEqual(expectedStopLoss);
  expect(stopLossPrice).toBeCloseTo(expectedStopLoss, 4);

  // Take Profit thấp hơn Last Price 5% (0.95 * lastPrice)
  const expectedTakeProfit = Number((lastPrice * 0.95).toFixed(5));
  await tradePage.setTakeProfitPrice(expectedTakeProfit);
  const takeProfitPrice = await tradePage.getTakeProfitPrice();
  expect(takeProfitPrice).toBeLessThan(lastPrice);
  expect(takeProfitPrice).toBeCloseTo(expectedTakeProfit, 4);

  await tradePage.submitOrder();

  const errorBanner = page.getByTestId('notification-box-description').first();
  const hasErrorBanner = await errorBanner
    .waitFor({ state: 'visible', timeout: 3000 })
    .then(() => true)
    .catch(() => false);

  if (hasErrorBanner) {
    const errText = await errorBanner.innerText();
    throw new Error(`Order submit error: ${errText}`);
  }

  await confirmationPage.waitForModalVisible();
  const modalStopLossPrice = await confirmationPage.getStopLossPrice();
  const modalTakeProfitPrice = await confirmationPage.getTakeProfitPrice();

  expect(modalStopLossPrice).toBeCloseTo(stopLossPrice, 4);
  expect(modalTakeProfitPrice).toBeCloseTo(takeProfitPrice, 4);

  await confirmationPage.confirmOrder();
  await page.waitForTimeout(2000);
  });

});