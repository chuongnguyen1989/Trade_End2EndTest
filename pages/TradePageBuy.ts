import { Page, Locator, expect } from '@playwright/test';

export type OrderSide = 'BUY' | 'SELL';
export type OrderTypeOption = 'Market' | 'Limit' | 'Stop' | 'Stop Limit';
export type TpPriceComparison = 'TP_HIGHER' | 'TP_LOWER' | 'EQUAL';

export interface DoubleLastPriceTpResult {
    lastPrice: number;
    tpPrice: number;
    comparison: TpPriceComparison;
    takeProfitPoint: number;
}

export interface OrderSlTpSetupResult {
    units: string;
    lastPrice: number;
    stopLossPrice: number;
    takeProfitPrice: number;
    takeProfitPoint: number;
}

export interface SlTpPointsSyncResult {
    orderPrice: number;
    pointSize: number;
    slPrice: number;
    slPoints: number;
    tpPrice: number;
    tpPoints: number;
}

export class TradePageBuy {
    private readonly page: Page;
    private readonly tradeButton: Locator;
    private readonly placeOrderButton: Locator;
    private readonly lastPriceValue: Locator;
    private readonly buyTab: Locator;
    private readonly sellTab: Locator;
    private readonly unitsInput: Locator;
    private readonly stopLossPriceInput: Locator;
    private readonly takeProfitPriceInput: Locator;
    private readonly takeProfitPointsInput: Locator;
    private readonly stopLossSection: Locator;
    private readonly takeProfitSection: Locator;
    private readonly stopLimitPriceInput: Locator;

    constructor(page: Page) {
        this.page = page;
        this.tradeButton = page.getByTestId('trade-button');
        this.placeOrderButton = page.getByTestId('trade-button-order');
        this.lastPriceValue = page
            .locator('div')
            .filter({ has: page.locator('div', { hasText: /^Last Price$/ }) })
            .locator('div')
            .filter({ hasText: /^\d+\.\d+$/ })
            .first();
        this.buyTab = page.getByRole('button', { name: /^buy/i }).first();
        this.sellTab = page.getByRole('button', { name: /^sell/i }).first();
        this.unitsInput = page.getByTestId('trade-input-volume');
        this.stopLossPriceInput = page.getByTestId('trade-input-stoploss-price');
        this.takeProfitPriceInput = page.getByTestId('trade-input-takeprofit-price');
        this.takeProfitPointsInput = page.getByTestId('trade-input-takeprofit-points');
        this.stopLossSection = page.locator('div').filter({ hasText: /^Stop Loss/ }).first();
        this.takeProfitSection = page.locator('div').filter({ hasText: /^Take Profit/ }).first();
        this.stopLimitPriceInput = page.locator('input[name="priceTrigger"]');
    }

    async selectSymbol(symbol: string): Promise<void> {
        const row = this.page.getByText(symbol, { exact: false }).first();
        if (await row.isVisible()) {
            await row.click();
        }
    }

    async waitForLastPriceLoaded(): Promise<string> {
        const lastPriceLabel = this.page.getByText('Last Price', { exact: true }).first();
        const siblingValue = lastPriceLabel.locator('xpath=following-sibling::*[1]');

        if (await siblingValue.count()) {
            await expect(siblingValue.first()).toHaveText(/^\d+\.\d+$/, { timeout: 20000 });
            return (await siblingValue.first().innerText()).trim();
        }

        await expect(this.lastPriceValue).toHaveText(/^\d+\.\d+$/, { timeout: 20000 });
        return (await this.lastPriceValue.innerText()).trim();
    }

    async getLastPriceText(): Promise<string> {
        return this.waitForLastPriceLoaded();
    }

    async getLastPrice(): Promise<number> {
        const text = await this.waitForLastPriceLoaded();
        const value = Number(text);
        expect(Number.isFinite(value) && value > 0).toBeTruthy();
        return value;
    }

    async setUnits(units: number | string): Promise<void> {
        const normalizedUnits = String(units).replace(/\./g, '');
        await this.unitsInput.fill(normalizedUnits);
    }

    async getUnits(): Promise<string> {
        return this.unitsInput.inputValue();
    }

    async selectSide(side: OrderSide): Promise<void> {
        if (side === 'BUY') {
            await this.buyTab.click();
            await expect(this.page.getByRole('button', { name: /place buy order/i })).toBeVisible();
        } else {
            await this.sellTab.click();
            await expect(this.page.getByRole('button', { name: /place sell order/i })).toBeVisible();
        }
    }

    async submitOrder(): Promise<void> {
        await expect(this.placeOrderButton).toBeVisible();
        await expect(this.placeOrderButton).toBeEnabled();
        await this.placeOrderButton.click();
    }

    async setStopLossPrice(price: number | string): Promise<void> {
        const strPrice = String(price);
        await this.stopLossPriceInput.click();
        await this.stopLossPriceInput.fill(strPrice);
        await expect(this.stopLossPriceInput).not.toHaveValue('');
    }

    async getStopLossPrice(): Promise<number> {
        const val = (await this.stopLossPriceInput.inputValue()).trim();
        if (!val) {
            throw new Error('Stop Loss price input is empty');
        }
        const parsed = Number(val);
        if (!Number.isFinite(parsed)) {
            throw new Error(`Invalid Stop Loss price value: "${val}"`);
        }
        return parsed;
    }

    async setStopLossPoints(points: number): Promise<void> {
        await this.stopLossSection.locator('input').nth(1).fill(String(points));
    }

    async setTakeProfitPrice(price: number | string): Promise<void> {
        const strPrice = String(price);
        await this.takeProfitPriceInput.click();
        await this.takeProfitPriceInput.fill(strPrice);
        await expect(this.takeProfitPriceInput).not.toHaveValue('');
    }

    async setTakeProfitPoints(points: number): Promise<void> {
        await this.takeProfitPointsInput.fill(String(points));
    }

    async getTakeProfitPrice(): Promise<number> {
        const val = (await this.takeProfitPriceInput.inputValue()).trim();
        if (!val) {
            throw new Error('Take Profit price input is empty');
        }
        const parsed = Number(val);
        if (!Number.isFinite(parsed)) {
            throw new Error(`Invalid Take Profit price value: "${val}"`);
        }
        return parsed;
    }

    async getTakeProfitPointsValue(): Promise<number> {
        const val = (await this.takeProfitPointsInput.inputValue()).trim();
        return Number(val);
    }

    compareLastPriceAndTp(lastPrice: number, tpPrice: number): TpPriceComparison {
        if (tpPrice > lastPrice) return 'TP_HIGHER';
        if (tpPrice < lastPrice) return 'TP_LOWER';
        return 'EQUAL';
    }

    calculateTakeProfitPoint(lastPrice: number, tpPrice: number, pointSize = 0.00001): number {
        return Math.round(Math.abs(tpPrice - lastPrice) / pointSize);
    }

    async setDoubleLastPriceTpAndCalcPoints(
        pointSize = 0.00001,
        decimals = 5
    ): Promise<DoubleLastPriceTpResult> {
        const lastPrice = await this.getLastPrice();
        const doublePrice = Number((lastPrice * 2).toFixed(decimals));

        await this.setTakeProfitPrice(doublePrice);
        const tpPrice = await this.getTakeProfitPrice();
        const comparison = this.compareLastPriceAndTp(lastPrice, tpPrice);
        const takeProfitPoint = this.calculateTakeProfitPoint(lastPrice, tpPrice, pointSize);

        return { lastPrice, tpPrice, comparison, takeProfitPoint };
    }

    async configureOrderWithSl10PercentAndDoubleTp(
        side: OrderSide = 'BUY',
        units: number | string = '10000',
        pointSize = 0.00001,
        decimals = 5
    ): Promise<OrderSlTpSetupResult> {
        await this.selectSide(side);

        const normalizedUnits = String(units).replace(/\./g, '');
        await this.setUnits(normalizedUnits);
        await expect(this.unitsInput).toHaveValue(normalizedUnits);

        const lastPrice = await this.getLastPrice();

        const rawSl = side === 'BUY' ? lastPrice * 0.9 : lastPrice * 1.1;
        await this.setStopLossPrice(rawSl.toFixed(decimals));

        const rawTp = lastPrice * 2;
        await this.setTakeProfitPrice(rawTp.toFixed(decimals));

        const stopLossPrice = await this.getStopLossPrice();
        const takeProfitPrice = await this.getTakeProfitPrice();
        const takeProfitPoint = this.calculateTakeProfitPoint(lastPrice, takeProfitPrice, pointSize);

        return {
            units: normalizedUnits,
            lastPrice,
            stopLossPrice,
            takeProfitPrice,
            takeProfitPoint,
        };
    }

    calculateSlPoints(side: OrderSide, entryPrice: number, slPrice: number, pointSize = 0.00001): number {
        const diff = side === 'BUY' ? entryPrice - slPrice : slPrice - entryPrice;
        return Math.round(diff / pointSize);
    }

    expectedSlPrice(
        side: OrderSide,
        entryPrice: number,
        points: number,
        pointSize = 0.00001,
        decimals = 5
    ): number {
        const raw = side === 'BUY' ? entryPrice - points * pointSize : entryPrice + points * pointSize;
        return Number(raw.toFixed(decimals));
    }

    expectedTpPrice(
        side: OrderSide,
        entryPrice: number,
        points: number,
        pointSize = 0.00001,
        decimals = 5
    ): number {
        const raw = side === 'BUY' ? entryPrice + points * pointSize : entryPrice - points * pointSize;
        return Number(raw.toFixed(decimals));
    }

    // --- Các phương thức mở rộng cho Stop Limit, Order Price và đồng bộ Price <-> Points ---

    async selectOrderType(orderType: OrderTypeOption): Promise<void> {
        const orderTypeDropdown = this.page.getByTestId('trade-dropdown-order-type');
        await orderTypeDropdown.click();
        const escaped = orderType.replace(/\s+/g, '\\s+');
        await this.page
            .getByRole('option', { name: new RegExp(`^${escaped}$`, 'i') })
            .or(this.page.getByText(new RegExp(`^${escaped}$`, 'i')).last())
            .click();
        await expect(orderTypeDropdown).toContainText(new RegExp(escaped, 'i'));
    }

    async setOrderPrice(price: number | string): Promise<void> {
        const input = this.page.locator('input[name="price"], input[placeholder="$"]').first();
        await input.click();
        await input.fill(String(price));
        await expect(input).not.toHaveValue('');
    }

    async getOrderPrice(): Promise<number> {
        const input = this.page.locator('input[name="price"], input[placeholder="$"]').first();
        const val = (await input.inputValue()).trim();
        const parsed = Number(val);
        expect(Number.isFinite(parsed)).toBeTruthy();
        return parsed;
    }

    async setStopLimitPrice(price: number | string): Promise<void> {
        await this.stopLimitPriceInput.click();
        await this.stopLimitPriceInput.fill(String(price));
        await expect(this.stopLimitPriceInput).not.toHaveValue('');
    }

    async getStopLimitPrice(): Promise<number> {
        const val = (await this.stopLimitPriceInput.inputValue()).trim();
        const parsed = Number(val);
        expect(Number.isFinite(parsed)).toBeTruthy();
        return parsed;
    }

    calcPercentOfLastPrice(lastPrice: number, percent: number, decimals = 3): number {
        return Number(((lastPrice * percent) / 100).toFixed(decimals));
    }

    getDecimalsFromPointSize(pointSize: number): number {
        const str = String(pointSize);
        if (str.includes('e-')) {
            return Number(str.split('e-')[1]);
        }
        const parts = str.split('.');
        return parts[1] ? parts[1].length : 0;
    }

    calculatePointsFromPrices(referencePrice: number, targetPrice: number, pointSize = 0.001): number {
        expect(pointSize).toBeGreaterThan(0);
        return Math.round(Math.abs(targetPrice - referencePrice) / pointSize);
    }

    calculateExpectedSlPriceBySide(
        side: OrderSide,
        referencePrice: number,
        points: number,
        pointSize = 0.001,
        decimals = this.getDecimalsFromPointSize(pointSize)
    ): number {
        const priceDelta = points * pointSize;
        const rawPrice = side === 'BUY' ? referencePrice - priceDelta : referencePrice + priceDelta;
        return Number(rawPrice.toFixed(decimals));
    }

    calculateExpectedTpPriceBySide(
        side: OrderSide,
        referencePrice: number,
        points: number,
        pointSize = 0.001,
        decimals = this.getDecimalsFromPointSize(pointSize)
    ): number {
        const priceDelta = points * pointSize;
        const rawPrice = side === 'BUY' ? referencePrice + priceDelta : referencePrice - priceDelta;
        return Number(rawPrice.toFixed(decimals));
    }

    async getStopLossPointsValue(): Promise<number> {
        const val = (await this.stopLossSection.locator('input').nth(1).inputValue()).trim();
        return Number(val);
    }

    async applyAndVerifySlTpPointsOnBuy(
        referencePrice: number,
        slPoints: number,
        tpPoints: number,
        pointSize = 0.001
    ): Promise<SlTpPointsSyncResult> {
        const decimals = this.getDecimalsFromPointSize(pointSize);
        const expectedSl = this.calculateExpectedSlPriceBySide('BUY', referencePrice, slPoints, pointSize, decimals);
        const expectedTp = this.calculateExpectedTpPriceBySide('BUY', referencePrice, tpPoints, pointSize, decimals);

        await this.setStopLossPoints(slPoints);
        await this.setTakeProfitPoints(tpPoints);

        const actualSlPrice = await this.getStopLossPrice();
        const actualTpPrice = await this.getTakeProfitPrice();

        expect(actualSlPrice).toBeCloseTo(expectedSl, decimals);
        expect(actualTpPrice).toBeCloseTo(expectedTp, decimals);

        return {
            orderPrice: referencePrice,
            pointSize,
            slPrice: actualSlPrice,
            slPoints,
            tpPrice: actualTpPrice,
            tpPoints,
        };
    }

    async applyAndVerifySlTpPricesOnBuy(
        referencePrice: number,
        slPriceInput: number,
        tpPriceInput: number,
        pointSize = 0.001
    ): Promise<SlTpPointsSyncResult> {
        const expectedSlPoints = this.calculatePointsFromPrices(referencePrice, slPriceInput, pointSize);
        const expectedTpPoints = this.calculatePointsFromPrices(referencePrice, tpPriceInput, pointSize);

        await this.setStopLossPrice(slPriceInput);
        await this.setTakeProfitPrice(tpPriceInput);

        const actualSlPoints = await this.getStopLossPointsValue();
        const actualTpPoints = await this.getTakeProfitPointsValue();

        expect(actualSlPoints).toBe(expectedSlPoints);
        expect(actualTpPoints).toBe(expectedTpPoints);

        return {
            orderPrice: referencePrice,
            pointSize,
            slPrice: slPriceInput,
            slPoints: actualSlPoints,
            tpPrice: tpPriceInput,
            tpPoints: actualTpPoints,
        };
    }
}