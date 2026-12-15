import { test, expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { AssetsPage } from '../pages/AssetsPage';
import { EditOrderPage } from '../pages/EditOrder';

test.setTimeout(120000);

const LOGIN_URL = 'https://aqxtrader.aquariux.com/web/login';

function getCurrentDatePlusDays(daysToAdd = 1): string {
  const now = new Date();
  now.setDate(now.getDate() + daysToAdd);

  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

function getCurrentDateYyyyMmDd(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

async function selectSpecifiedDateAndTimePlusOneDay(page: Page): Promise<string> {
  const expiryDropdown = page.getByTestId('edit-dropdown-expiry');
  await expect(expiryDropdown).toBeVisible({ timeout: 10000 });
  await expiryDropdown.click();

  const option = page
    .getByRole('option', { name: /specified\s+date\s+and\s+time/i })
    .or(page.getByText(/^Specified Date and Time$/i).last());

  await expect(option).toBeVisible({ timeout: 10000 });
  await option.click();
  await expect(expiryDropdown).toContainText(/specified\s+date\s+and\s+time/i);

  const targetDate = getCurrentDatePlusDays(1);
  const expiryDateField = page.getByTestId('edit-input-expiry-date');
  await expect(expiryDateField).toBeVisible({ timeout: 10000 });
  await expiryDateField.click();

  const innerInput = expiryDateField.locator('input').first();
  if ((await innerInput.count()) > 0 && (await innerInput.isEditable().catch(() => false))) {
    await innerInput.fill(targetDate);
  } else {
    const dayNumber = String(Number(targetDate.split('-')[2]));
    const dateOption = page
      .locator('[data-value], button, td, div')
      .filter({ hasText: new RegExp(`^0?${dayNumber}$`) })
      .last();
    await expect(dateOption).toBeVisible({ timeout: 10000 });
    await dateOption.click();
  }

  return targetDate;
}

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

  test('Edit latest pending order Expiry: "Specified Date AND TIME" then error message appear', async ({
    page,
  }) => {
    const assetsPage = new AssetsPage(page);
    const editOrderPage = new EditOrderPage(page);

    await assetsPage.navigateToAssets();
    await assetsPage.openTab('Pending Orders');
    await assetsPage.clickEditLatestOrder();

    // "Specified Date and Time" set by default
    await editOrderPage.chooseSpecifiedDateAndTimeAndConfirm();

    const confirmOrderBtn = page.getByTestId('trade-confirmation-button-confirm');
    const hasOrderConfirmation = await confirmOrderBtn
      .waitFor({ state: 'visible', timeout: 8000 })
      .then(() => true)
      .catch(() => false);

    if (hasOrderConfirmation) {
      await expect(confirmOrderBtn).toBeEnabled({ timeout: 15000 });
      await confirmOrderBtn.click();
      await expect(confirmOrderBtn).toBeHidden({ timeout: 15000 });
    }

    const errorNotification = page.getByTestId('notification-box-description').first();
    await expect(errorNotification).toBeVisible({ timeout: 15000 });
    await expect(errorNotification).toHaveText('Invalid Expiration Date. Please try again.');
  });

  test('Edit latest pending order Expiry: "Specified Date AND TIME" is current date plus 1', async ({
    page,
  }) => {
    const assetsPage = new AssetsPage(page);
    const editOrderPage = new EditOrderPage(page);

    await assetsPage.navigateToAssets();
    await assetsPage.openTab('Pending Orders');
    await assetsPage.clickEditLatestOrder();

    await editOrderPage.waitForModalVisible();
    const nextDateStr = await selectSpecifiedDateAndTimePlusOneDay(page);
    await expect(page.getByTestId('edit-input-expiry-date')).toContainText(nextDateStr);

    await editOrderPage.confirmOrderEdit();

    const confirmOrderBtn = page.getByTestId('trade-confirmation-button-confirm');
    const hasOrderConfirmation = await confirmOrderBtn
      .waitFor({ state: 'visible', timeout: 8000 })
      .then(() => true)
      .catch(() => false);

    if (hasOrderConfirmation) {
      await expect(confirmOrderBtn).toBeEnabled({ timeout: 15000 });
      await confirmOrderBtn.click();
      await expect(confirmOrderBtn).toBeHidden({ timeout: 15000 });
    }

    const editOrderHeading = page.getByText('Edit Order', { exact: true });
    const errorNotification = page.getByTestId('notification-box-description').first();

    const modalClosed = await editOrderHeading
      .waitFor({ state: 'hidden', timeout: 15000 })
      .then(() => true)
      .catch(() => false);

    if (!modalClosed) {
      await expect(errorNotification).toBeVisible({ timeout: 10000 });
      return;
    }

    // Verify the Expiry Date column on the Pending Orders table contains current date + 1
    const expiryDateCell = page.getByTestId('asset-pending-column-expiry-date').first();
    await expect(expiryDateCell).toBeVisible({ timeout: 15000 });
    await expect(expiryDateCell).toContainText(nextDateStr, { timeout: 15000 });
  });

  test('Edit latest pending order Expiry: "Specified Date" is current date', async ({
    page,
  }) => {
    const assetsPage = new AssetsPage(page);
    const editOrderPage = new EditOrderPage(page);

    await assetsPage.navigateToAssets();
    await assetsPage.openTab('Pending Orders');
    await assetsPage.clickEditLatestOrder();

    await editOrderPage.waitForModalVisible();

    const expiryDropdown = page.getByTestId('edit-dropdown-expiry');
    await expect(expiryDropdown).toBeVisible({ timeout: 10000 });
    await expiryDropdown.click();

    const specifiedDateOption = page
      .getByRole('option', { name: /^specified\s+date$/i })
      .or(page.getByText(/^Specified Date$/i).last());
    await expect(specifiedDateOption).toBeVisible({ timeout: 10000 });
    await specifiedDateOption.click();
    await expect(expiryDropdown).toContainText(/^Specified Date$/i);

    // Keep the default Expiry Date (current date) and click Confirm on Edit Order
    await editOrderPage.confirmOrderEdit();

    // Click Confirm on the Order Confirmation modal
    const confirmOrderBtn = page.getByTestId('trade-confirmation-button-confirm');
    await expect(confirmOrderBtn).toBeVisible({ timeout: 15000 });
    await expect(confirmOrderBtn).toBeEnabled({ timeout: 15000 });
    await confirmOrderBtn.click();

    await expect(confirmOrderBtn).toBeHidden({ timeout: 15000 });
    await expect(page.getByText('Edit Order', { exact: true })).toBeHidden({ timeout: 15000 });

    // Check the Expiry Date column of the first row under Assets -> Pending Orders
    const expectedDate = getCurrentDateYyyyMmDd();
    const latestExpiryDateCell = page.getByTestId('asset-pending-column-expiry-date').first();
    await expect(latestExpiryDateCell).toBeVisible({ timeout: 15000 });
    await expect(latestExpiryDateCell).toHaveText(expectedDate, { timeout: 15000 });
  });
});