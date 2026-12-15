import { test, expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { AssetsPage } from '../pages/AssetsPage';
import { EditOrderPage } from '../pages/EditOrder';

test.setTimeout(120000);

const LOGIN_URL = 'https://aqxtrader.aquariux.com/web/login';

test.describe('AssetsPage - Total & Profit/Loss scenarios', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(LOGIN_URL);
    const loginPage = new LoginPage(page);
    await loginPage.loginvalidUser();
    await expect(page).toHaveURL(/\/web\/trade/, { timeout: 20000 });
  });

  test('Verify Total count and Profit/Loss summary on Assets page', async ({ page }) => {
    const assetsPage = new AssetsPage(page);

    await assetsPage.navigateToAssets();
    await assetsPage.openTab('Open Positions');

    const totalCount = await assetsPage.getTotalCount();
    const summaryProfitLoss = await assetsPage.getSummaryProfitLoss();
    const calculated = await assetsPage.calculateRowProfitLossSum();

    expect(totalCount).toBeGreaterThanOrEqual(0);
    expect(Number.isFinite(summaryProfitLoss)).toBeTruthy();

    // When the table displays all rows matching Total, the sum of row Profit/Loss matches the summary
    if (calculated.rowCount === totalCount) {
      expect(summaryProfitLoss).toBeCloseTo(calculated.totalProfitLoss, 2);
    }

    // Net profit/loss = total profit (positive) + total loss (negative)
    expect(calculated.totalProfitLoss).toBeCloseTo(calculated.totalProfit + calculated.totalLoss, 2);
  });

  test('Edit latest pending order expiry: Good Till Cancelled and confirm', async ({ page }) => {
    const assetsPage = new AssetsPage(page);
    const editOrderPage = new EditOrderPage(page);

    await assetsPage.navigateToAssets();
    await assetsPage.openTab('Pending Orders');
    await assetsPage.clickEditLatestOrder();

    await editOrderPage.chooseGoodTillCancelledAndConfirm();
  });

  test('Edit latest pending order expiry: Good Till Day and confirm', async ({ page }) => {
    const assetsPage = new AssetsPage(page);
    const editOrderPage = new EditOrderPage(page);

    await assetsPage.navigateToAssets();
    await assetsPage.openTab('Pending Orders');
    await assetsPage.clickEditLatestOrder();

    await editOrderPage.chooseGoodTillDayAndConfirm();

    const confirmOrderBtn = page.getByTestId('trade-confirmation-button-confirm');
    const editOrderHeading = page.getByText('Edit Order', { exact: true });

    // Wait for either the Order Confirmation modal to appear or the Edit Order modal to close directly
    const hasOrderConfirmation = await confirmOrderBtn
      .waitFor({ state: 'visible', timeout: 10000 })
      .then(() => true)
      .catch(() => false);

    if (hasOrderConfirmation) {
      await expect(confirmOrderBtn).toBeEnabled({ timeout: 15000 });
      await confirmOrderBtn.click();
      await expect(confirmOrderBtn).toBeHidden({ timeout: 15000 });
    }

    await expect(editOrderHeading).toBeHidden({ timeout: 15000 });
  });
});