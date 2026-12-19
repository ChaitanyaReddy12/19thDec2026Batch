import { Page } from "playwright/test";
import { pageFixture } from "../hooks/pageFixture";


export class ForgotYourPasswordPage {

    constructor(public page: Page) {

        this.page = page
    }

    private Elements = {

        usernameTextboxPlaceholder: "Username",
        cancelButtonCssSelector: '[type="button"]',
        resetPasswordButtonCssSelector: '[type="submit"]',
    }

    async enterUsername(username: string) {

        await pageFixture.page.getByPlaceholder(this.Elements.usernameTextboxPlaceholder).fill(username)
    }

    async clickCancelButton() {

        await pageFixture.page.locator(this.Elements.cancelButtonCssSelector).click()
    }

     async clickResetPasswordButton() {

        await pageFixture.page.locator(this.Elements.resetPasswordButtonCssSelector).click()
    }
}