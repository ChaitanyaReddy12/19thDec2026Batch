import { Page } from "playwright/test";
import { pageFixture } from "../hooks/pageFixture";


export class AdminPage {

    constructor(public page: Page) {

        this.page = page
    }

    private Elements = {

        usernameTextboxXpath: "//*[@class='oxd-input oxd-input--active']",
        submitButtonCssSelector: '[type="submit"]',
        resetButtonXpath: "//*[text()=' Reset ']"
    }

    async enterDataToTheUsernameTextbox(username: string) {

        await pageFixture.page.locator(this.Elements.usernameTextboxXpath).last().fill(username)
    }

    async clickSubmitButton() {

        await pageFixture.page.locator(this.Elements.submitButtonCssSelector).click()
    }

    async clickResetButton() {

        await pageFixture.page.locator(this.Elements.resetButtonXpath).click()
    }
}