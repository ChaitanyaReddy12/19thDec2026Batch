import { Page } from "playwright/test";
import { pageFixture } from "../hooks/pageFixture";


export class LoginPage {

    constructor(public page: Page) {

        this.page = page
    }

    private Elements = {

        orangeHRMLOGOUsingAltText: "company-branding",
        loginText: "Login",
        usernameTextboxPlaceholder: "Username",
        passwordTextboxPlaceholder: "Password",
        loginButtonCssSelector: '[type="submit"]',
        forgotYourPasswordLinkXpath: '//*[text()="Forgot your password? "]'
    }

    async navigateToOrangeHRM(url: string) {

        await pageFixture.page.goto(url)
    }

    async enterCredentials(username: string, password: string) {

        await pageFixture.page.getByPlaceholder(this.Elements.usernameTextboxPlaceholder).fill(username)

        await pageFixture.page.getByPlaceholder(this.Elements.passwordTextboxPlaceholder).fill(password)

        await pageFixture.page.locator(this.Elements.loginButtonCssSelector).click()
    }

    async clickForgotYourPasswordLink() {

        await pageFixture.page.locator(this.Elements.forgotYourPasswordLinkXpath).click()
    }
}

/* constructor and parameterized constructor concept
inheritance
access modifiers
test data reading from json file*/