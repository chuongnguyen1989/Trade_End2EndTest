import { Page, Locator, expect } from '@playwright/test';

export class EditOrderPage {
    private readonly page: Page;
    private readonly editOrderHeading: Locator;
    private readonly expiryDropdown: Locator;
    private readonly confirmButton: Locator;
    private readonly cancelButton: Locator;
    private readonly stopLossPriceInput: Locator;
    private readonly takeProfitPriceInput: Locator;

    constructor(page: Page) {
        this.page = page;
        this.editOrderHeading = page.getByText('Edit Order', { exact: true });
        this.expiryDropdown = page.getByTestId('edit-dropdown-expiry');
        this.confirmButton = page.getByTestId('edit-button-order');
        this.cancelButton = page.getByTestId('edit-button-cancel');
        this.stopLossPriceInput = page.getByTestId('trade-input-stoploss-price');
        this.takeProfitPriceInput = page.getByTestId('trade-input-takeprofit-price');
    }

    async waitForModalVisible(): Promise<void> {
        await expect(this.editOrderHeading).toBeVisible({ timeout: 15000 });
        await expect(this.expiryDropdown).toBeVisible({ timeout: 15000 });
        await expect(this.confirmButton).toBeVisible({ timeout: 15000 });
    }

    async selectGoodTillCancelled(): Promise<void> {
        await this.waitForModalVisible();
        await this.expiryDropdown.click();

        const option = this.page
            .getByRole('option', { name: /good\s+till\s+cancel(l)?ed/i })
            .or(this.page.getByText(/good\s+till\s+cancel(l)?ed/i).last());

        await expect(option).toBeVisible({ timeout: 10000 });
        await option.click();
        await expect(this.expiryDropdown).toContainText(/good\s+till\s+cancel(l)?ed/i);
    }

    async confirmOrderEdit(): Promise<void> {
        await expect(this.confirmButton).toBeVisible({ timeout: 10000 });
        await expect(this.confirmButton).toBeEnabled({ timeout: 10000 });
        await this.confirmButton.click();
    }

    async chooseGoodTillCancelledAndConfirm(): Promise<void> {
        await this.selectGoodTillCancelled();
        await this.confirmOrderEdit();
    }

    async getStopLossPrice(): Promise<number> {
        await expect(this.stopLossPriceInput).toBeVisible({ timeout: 10000 });
        const raw = (await this.stopLossPriceInput.inputValue()).replace(/,/g, '').trim();
        const val = Number(raw);
        expect(Number.isFinite(val)).toBeTruthy();
        return val;
    }

    async setTakeProfitPrice(price: number | string): Promise<void> {
        await expect(this.takeProfitPriceInput).toBeVisible({ timeout: 10000 });
        await this.takeProfitPriceInput.click();
        await this.takeProfitPriceInput.fill(String(price));
        await expect(this.takeProfitPriceInput).toHaveValue(String(price));
    }

    getTpErrorMessageLocator(): Locator {
        return this.page
            .locator('div')
            .filter({ hasText: /^Take Profit must be greater than price\.$/i })
            .last();
    }
    async selectGoodTillDay(): Promise<void> {
  await this.waitForModalVisible();
  await this.expiryDropdown.click();

  const option = this.page
    .getByRole('option', { name: /good\s+till\s+day/i })
    .or(this.page.getByText(/^Good Till Day$/i).last());

  await expect(option).toBeVisible({ timeout: 10000 });
  await option.click();
  await expect(this.expiryDropdown).toContainText(/good\s+till\s+day/i);
  }

  async chooseGoodTillDayAndConfirm(): Promise<void> {
  await this.selectGoodTillDay();
  await this.confirmOrderEdit();
  }

  async selectSpecifiedDateAndTime(dateValue?: string, timeValue?: string): Promise<void> {
  await this.waitForModalVisible();
  await this.expiryDropdown.click();

  const option = this.page
    .getByRole('option', { name: /specified\s+date\s+and\s+time/i })
    .or(this.page.getByText(/^Specified Date and Time$/i).last());

  await expect(option).toBeVisible({ timeout: 10000 });
  await option.click();
  await expect(this.expiryDropdown).toContainText(/specified\s+date\s+and\s+time/i);

  const expirySection = this.page
    .locator('div')
    .filter({ hasText: /^Expiry Date & Time/i })
    .first();

  if (dateValue) {
    const dateInput = expirySection.locator('input').first();
    await expect(dateInput).toBeVisible({ timeout: 10000 });
    await dateInput.fill(dateValue);
    }

  if (timeValue) {
    const timeInput = expirySection.locator('input').nth(1);
    await expect(timeInput).toBeVisible({ timeout: 10000 });
    await timeInput.fill(timeValue);
    }
  } 

  async chooseSpecifiedDateAndTimeAndConfirm(dateValue?: string, timeValue?: string): Promise<void> {
  await this.selectSpecifiedDateAndTime(dateValue, timeValue);
  await this.confirmOrderEdit();
  }
}