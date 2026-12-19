import { Given, Then } from "@cucumber/cucumber";
import { LoginPage } from "../Pages/LoginPage";
import { pageFixture } from "../hooks/pageFixture";
import { Credentials } from "../Files/TestData.json"
import { ForgotYourPasswordPage } from "../Pages/ForgotYourPasswordPage";
import { AdminPage } from "../Pages/AdminPage";
import { HomePage } from "../Pages/HomePage";

let lp: LoginPage

let fyp: ForgotYourPasswordPage

let ap: AdminPage

let hp: HomePage

Given('I launch the OrangeHRM Application', async function () {

    lp = new LoginPage(pageFixture.page)

    lp.navigateToOrangeHRM(Credentials.url)
})

Given('I verify Login functionliaty for the OrangeHRM Application', async function () {

    lp = new LoginPage(pageFixture.page)

    lp.enterCredentials(Credentials.username, Credentials.password)
})

Then('I verify forgot your password functionliaty for the OrangeHRM Application', async function () {

    lp = new LoginPage(pageFixture.page)

    await pageFixture.page.waitForTimeout(5000)

    lp.clickForgotYourPasswordLink()

    fyp = new ForgotYourPasswordPage(pageFixture.page)

    await pageFixture.page.waitForTimeout(5000)

    fyp.enterUsername(Credentials.usernameFYP)

    await pageFixture.page.waitForTimeout(5000)

    fyp.clickCancelButton()

    await pageFixture.page.waitForTimeout(5000)
})

Then('I enter data', async function () {

    hp = new HomePage(pageFixture.page)

    await pageFixture.page.waitForTimeout(5000)

    hp.clickAdminTab()

    await pageFixture.page.waitForTimeout(5000)

    ap = new AdminPage(pageFixture.page)

    await pageFixture.page.waitForTimeout(5000)

    ap.enterDataToTheUsernameTextbox(Credentials.usernameinAdminPage)

    await pageFixture.page.waitForTimeout(5000)

    ap.clickSubmitButton()

    await pageFixture.page.waitForTimeout(5000)

     ap.enterDataToTheUsernameTextbox(Credentials.usernameinAdminPage)

    await pageFixture.page.waitForTimeout(5000)

    ap.clickResetButton()

    await pageFixture.page.waitForTimeout(5000)
})

Then('I logout from the OrangeHRM Application',async function(){

     hp = new HomePage(pageFixture.page)

    await pageFixture.page.waitForTimeout(5000)

    hp.clickUserDropdown()

    await pageFixture.page.waitForTimeout(5000)

    hp.clickLogout()

    await pageFixture.page.waitForTimeout(5000)

})