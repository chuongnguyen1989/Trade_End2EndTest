import { Page, Locator, expect } from '@playwright/test';

export interface RowProfitLossSummary {
    rowCount: number;
    totalProfitLoss: number;
    totalProfit: number;
    totalLoss: number;
}

export class AssetsPage {
    private readonly page: Page;
    private readonly assetsSidebarOption: Locator;
    private readonly totalAssetsHeading: Locator;
    private readonly accountInfoHeading: Locator;
    private readonly openPositionsTab: Locator;
    private readonly pendingOrdersTab: Locator;
    private readonly positionsHistoryTab: Locator;
    private readonly totalSummaryValue: Locator;
    private readonly profitLossSummaryValue: Locator;

    constructor(page: Page) {
        this.page = page;
        this.assetsSidebarOption = page.getByTestId('side-bar-option-assets');
        this.totalAssetsHeading = page.getByText('Total Assets', { exact: false }).first();
        this.accountInfoHeading = page.getByText('Account Information', { exact: false }).first();
        this.openPositionsTab = page
            .getByRole('tab', { name: /open positions/i })
            .or(page.getByText(/open positions/i).first());
        this.pendingOrdersTab = page
            .getByRole('tab', { name: /pending orders/i })
            .or(page.getByText(/pending orders/i).first());
        this.positionsHistoryTab = page
            .getByRole('tab', { name: /positions history/i })
            .or(page.getByText(/positions history/i).first());
        this.totalSummaryValue = page.getByTestId('asset-summary-total');
        this.profitLossSummaryValue = page.getByTestId('asset-summary-profit-loss');
    }

    async navigateToAssets(): Promise<void> {
        await expect(this.assetsSidebarOption).toBeVisible();
        await this.assetsSidebarOption.click();
        await this.waitForAssetPageLoaded();
    }

    async waitForAssetPageLoaded(): Promise<void> {
        await expect(this.page).toHaveURL(/\/web\/assets/, { timeout: 20000 });
        await expect(this.totalAssetsHeading).toBeVisible({ timeout: 20000 });
        await expect(this.accountInfoHeading).toBeVisible({ timeout: 20000 });
    }

    async getAccountIdText(): Promise<string> {
        const label = this.page.getByText('Account ID', { exact: true }).first();
        const valueLocator = label.locator('xpath=following-sibling::*[1]');
        await expect(valueLocator).toBeVisible({ timeout: 10000 });
        return (await valueLocator.innerText()).trim();
    }

    async openTab(tabName: 'Open Positions' | 'Pending Orders' | 'Positions History'): Promise<void> {
        if (tabName === 'Open Positions') {
            await this.openPositionsTab.click();
        } else if (tabName === 'Pending Orders') {
            await this.pendingOrdersTab.click();
        } else {
            await this.positionsHistoryTab.click();
        }
    }

    parseNumericValue(rawText: string): number {
        const cleaned = rawText.replace(/,/g, '').replace(/\s+/g, '').trim();
        const parsed = Number(cleaned);
        expect(Number.isFinite(parsed)).toBeTruthy();
        return parsed;
    }

    async getTotalCount(): Promise<number> {
        await expect(this.totalSummaryValue).toBeVisible({ timeout: 15000 });
        const text = (await this.totalSummaryValue.innerText()).trim();
        return this.parseNumericValue(text);
    }

    async getSummaryProfitLoss(): Promise<number> {
        await expect(this.profitLossSummaryValue).toBeVisible({ timeout: 15000 });
        const text = (await this.profitLossSummaryValue.innerText()).trim();
        return this.parseNumericValue(text);
    }

    private async extractHeaderTexts(headerCells: Locator): Promise<string[]> {
        const count = await headerCells.count();
        const result: string[] = [];
        for (let i = 0; i < count; i++) {
            const cell = headerCells.nth(i);
            const inner = (await cell.innerText().catch(() => '')).trim();
            const raw = inner || ((await cell.textContent().catch(() => '')) || '').trim();
            result.push(raw.replace(/\s+/g, ' '));
        }
        return result;
    }

    async calculateRowProfitLossSum(): Promise<RowProfitLossSummary> {
        const positionsTable = this.page
            .locator('table')
            .filter({ hasText: /profit[\s/]*loss/i })
            .first();

        await expect(positionsTable).toBeVisible({ timeout: 15000 });

        const thHeaders = positionsTable.locator('thead th');
        const roleHeaders = positionsTable.locator('[role="columnheader"]');

        let profitLossColIndex = -1;
        if ((await thHeaders.count()) > 0) {
            const headers = await this.extractHeaderTexts(thHeaders);
            profitLossColIndex = headers.findIndex((h) => /profit[\s/]*loss/i.test(h));
        }

        if (profitLossColIndex < 0 && (await roleHeaders.count()) > 0) {
            const headers = await this.extractHeaderTexts(roleHeaders);
            profitLossColIndex = headers.findIndex((h) => /profit[\s/]*loss/i.test(h));
        }

        expect(
            profitLossColIndex,
            'Could not find Profit/Loss column index in table header'
        ).toBeGreaterThanOrEqual(0);

        const rows = positionsTable.locator('tbody tr');
        const rowCount = await rows.count();
        let totalProfitLoss = 0;
        let totalProfit = 0;
        let totalLoss = 0;

        for (let i = 0; i < rowCount; i++) {
            const cells = rows.nth(i).locator('td');
            if ((await cells.count()) <= profitLossColIndex) {
                continue;
            }
            const targetCell = cells.nth(profitLossColIndex);
            const rawCell =
                (await targetCell.innerText().catch(() => '')).trim() ||
                ((await targetCell.textContent().catch(() => '')) || '').trim();

            if (!rawCell || rawCell === '--' || rawCell === '-') {
                continue;
            }

            const value = this.parseNumericValue(rawCell);
            totalProfitLoss += value;
            if (value > 0) {
                totalProfit += value;
            } else if (value < 0) {
                totalLoss += value;
            }
        }

        return {
            rowCount,
            totalProfitLoss: Number(totalProfitLoss.toFixed(2)),
            totalProfit: Number(totalProfit.toFixed(2)),
            totalLoss: Number(totalLoss.toFixed(2)),
        };
    }

    async getTopOrderRow(): Promise<Locator> {
        const pendingRows = this.page.locator('tbody tr[data-testid="asset-pending-list-item"]');
        if ((await pendingRows.count()) > 0) {
            const topRow = pendingRows.first();
            await expect(topRow).toBeVisible({ timeout: 15000 });
            return topRow;
        }

        const table = this.page.locator('table').first();
        await expect(table).toBeVisible({ timeout: 15000 });
        const firstRow = table.locator('tbody tr').first();
        await expect(firstRow).toBeVisible({ timeout: 15000 });
        return firstRow;
    }

    async clickEditLatestOrder(): Promise<string> {
        const topRow = await this.getTopOrderRow();
        const orderNoText = (await topRow.locator('td').nth(1).innerText().catch(() => '')).trim();

        const editButton = topRow.getByTestId('asset-open-button-edit').first();
        await expect(editButton).toBeVisible({ timeout: 10000 });
        await editButton.click();

        return orderNoText;
    }

    // --- Hàm mới: đếm pending orders qua data-testid="asset-pending-column-order-id" ---

    async countPendingOrdersByOrderId(): Promise<number> {
        const orderIdCells = this.page.locator('[data-testid="asset-pending-column-order-id"]');
        await expect(orderIdCells.first()).toBeVisible({ timeout: 15000 });

        const totalElements = await orderIdCells.count();
        let validCount = 0;

        for (let i = 0; i < totalElements; i++) {
            const text = (await orderIdCells.nth(i).innerText().catch(() => '')).trim();
            if (text.length > 0 && text !== '--') {
                validCount += 1;
            }
        }

        return validCount;
    }
}