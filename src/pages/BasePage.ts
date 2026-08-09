import { expect, Page } from '@playwright/test';

export abstract class BasePage {

    protected readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    /**
     * Navigate to a specific URL.
     */
    async goto(url: string): Promise<void> {
        await this.page.goto(url);
    }

    /**
     * Wait until page DOM is loaded.
     */
    async waitForPageLoaded(): Promise<void> {
        await this.page.waitForLoadState('domcontentloaded');
    }

    /**
     * Reload current page.
     */
    async refresh(): Promise<void> {
        await this.page.reload();
    }

    /**
     * Navigate back.
     */
    async goBack(): Promise<void> {
        await this.page.goBack();
    }

    /**
     * Navigate forward.
     */
    async goForward(): Promise<void> {
        await this.page.goForward();
    }

    /**
     * Return current page title.
     */
    async getTitle(): Promise<string> {
        return await this.page.title();
    }

    /**
     * Return current URL.
     */
    getCurrentUrl(): string {
        return this.page.url();
    }

    /**
     * Verify current URL.
     */
    async verifyUrl(expectedUrl: string): Promise<void> {
        await expect(this.page).toHaveURL(expectedUrl);
    }

    /**
     * Verify page title.
     */
    async verifyTitle(expectedTitle: string): Promise<void> {
        await expect(this.page).toHaveTitle(expectedTitle);
    }

    /**
     * Capture screenshot.
     */
    async takeScreenshot(fileName: string): Promise<void> {
        await this.page.screenshot({
            path: `screenshots/${fileName}.png`,
            fullPage: true
        });
    }

}