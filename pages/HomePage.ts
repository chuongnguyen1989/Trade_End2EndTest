import { Page, Locator, expect } from '@playwright/test';

export class HomePage {
    private readonly page: Page;
    private readonly tradeSidebarOption: Locator;
    private readonly marketsSidebarOption: Locator;
    private readonly assetsSidebarOption: Locator;


    constructor(page: Page) {
        this.page = page;
        this.tradeSidebarOption = page.getByTestId('side-bar-option-trade');
        this.marketsSidebarOption = page.getByTestId('side-bar-option-markets');
        this.assetsSidebarOption = page.getByTestId('side-bar-option-assets');

    }

    async clickAssets(): Promise<void> {
        await expect(this.assetsSidebarOption).toBeVisible();
        await this.assetsSidebarOption.click();
        await expect(this.page).toHaveURL(/\/web\/assets/);
        await expect(this.page.getByText('Total Assets', { exact: false }).first()).toBeVisible();
    }

}