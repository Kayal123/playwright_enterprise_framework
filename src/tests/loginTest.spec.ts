import { test } from "@playwright/test";
import LoginPage from "../pages/LoginPage";

test("test", async({page}) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigationToLoginPage();
    await loginPage.fillUsername("akayal.ms710@agentforce.com");
    await loginPage.fillPassword("mySalesforce@01");
    const homePage = await loginPage.clickLoginButton();
    await page.waitForLoadState('networkidle');
    
    //await homePage.printTitle();
    await homePage.expectServiceTitleToBeVisible();

});