import { Page } from "playwright/test";
import { pageFixture } from "../hooks/pageFixture";


export class HomePage {

    constructor(public page: Page) {

        this.page = page
    }

    private Elements = {

        adminText: "//*[text()='Admin']",
        pimText: "PIM",
        leaveText: "Leave",
        userDropdownCssSelector: ".oxd-userdropdown-name",
        aboutText: "About",
        logoutText: "Logout"
    }

    async clickAdminTab() {

        await pageFixture.page.locator(this.Elements.adminText).click()
    }

    async clickUserDropdown() {

        await pageFixture.page.locator(this.Elements.userDropdownCssSelector).click()
    }

    async clickLogout() {

        await pageFixture.page.getByText(this.Elements.logoutText).click()
    }
}