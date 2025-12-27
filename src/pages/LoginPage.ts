import { Page } from "@playwright/test"
import HomePage from "./HomePage";

export default class LoginPage{
    private readonly usernameInputSelector = "#username";
    private readonly passwordInputSelector = "#password";
    private readonly loginButtonSelector = "#Login";

    constructor(private page: Page) {

    }

    async navigationToLoginPage() {
        await this.page.goto("/");
    }

    async fillUsername(username: string) {
        await this.page.locator(this.usernameInputSelector).fill(username);
    }

    async fillPassword(password: string)
    {
        await this.page.locator(this.passwordInputSelector).fill(password);
    }

    async clickLoginButton() {
        await this.page
        .locator(this.loginButtonSelector)
            .click()
            .catch((error) => {
                console.error(`Error clickinglogin button: ${error}`)
                throw error;
            });
            const homePage = new HomePage(this.page);
            return homePage;
    }
}