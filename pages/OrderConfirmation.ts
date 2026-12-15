import { Page, Locator, expect } from '@playwright/test';

export type ConfirmationFieldLabel = 'Volume' | 'Stop Loss' | 'Take Profit' | 'Fill Policy';

export class OrderConfirmationPage {
    private readonly page: Page;
    private readonly modalHeading: Locator;
    private readonly orderConfirmationMessage: Locator;
    private readonly confirmButton: Locator;
    private readonly cancelButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.modalHeading = page.getByText('Order Confirmation', { exact: true });
        this.orderConfirmationMessage = page.getByTestId('order-confirmation-message');
        this.confirmButton = page.getByRole('button', { name: /^confirm$/i });
        this.cancelButton = page.getByRole('button', { name: /^cancel$/i });
    }

    private confirmationRowValue(labelText: ConfirmationFieldLabel): Locator {
        const label = this.page
            .getByTestId('trade-confirmation-label')
            .filter({ has: this.page.getByText(labelText, { exact: true }) })
            .first();

        return label.locator('xpath=..').locator('[data-testid="trade-confirmation-value"]').first();
    }

    async waitForModalVisible(): Promise<void> {
        await expect(this.modalHeading).toBeVisible();
    }

    async getStopLossText(): Promise<string> {
        const locator = this.confirmationRowValue('Stop Loss');
        await expect(locator).toBeVisible();
        return (await locator.innerText()).trim();
    }

    async getStopLossPrice(): Promise<number> {
        const text = await this.getStopLossText();
        const value = Number(text.replace(/[^0-9.-]/g, ''));
        expect(Number.isFinite(value)).toBeTruthy();
        return value;
    }

    async getTakeProfitText(): Promise<string> {
        const locator = this.confirmationRowValue('Take Profit');
        await expect(locator).toBeVisible();
        return (await locator.innerText()).trim();
    }

    async getTakeProfitPrice(): Promise<number> {
        const text = await this.getTakeProfitText();
        const value = Number(text.replace(/[^0-9.-]/g, ''));
        expect(Number.isFinite(value)).toBeTruthy();
        return value;
    }

    async confirmOrder(): Promise<void> {
        await expect(this.confirmButton).toBeEnabled();
        await this.confirmButton.click();
    }

    async cancelOrder(): Promise<void> {
        await expect(this.cancelButton).toBeEnabled();
        await this.cancelButton.click();
    }
}