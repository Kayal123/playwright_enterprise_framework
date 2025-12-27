import { Page, expect } from "@playwright/test";

export default class HomePage {
    private readonly serviceTitleLocator = "/Service/";
    private readonly serviceLoc = "/html/body/div[4]/div[1]/section/div[2]/div[1]/one-appnav/div/div/div/h1/span";
    constructor(private page: Page) {

    }

    async printTitle() {
        const title = await this.page.locator(this.serviceLoc).getAttribute("Title");
        console.log('Page Title:', title);
    }
 
    async expectServiceTitleToBeVisible() {
        //await expect(this.page).toHaveTitle("Verify Your Identity | Salesforce");
        await expect(this.page.getByText(this.serviceTitleLocator)).toBeVisible({ timeout: 15000 });
    }
}