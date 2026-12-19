Feature: OrangeHRM Application Verification

    Background: OrangeHRM Application Launching
        Given I launch the OrangeHRM Application

    @method1
    Scenario: Verify Login functionliaty for the OrangeHRM Application
        Then I verify Login functionliaty for the OrangeHRM Application

    @method1
    Scenario: Verify forgot your password functionliaty for the OrangeHRM Application
        Then I verify forgot your password functionliaty for the OrangeHRM Application

    @method1
    Scenario: Verify Login functionliaty for the OrangeHRM Application
        Then I verify Login functionliaty for the OrangeHRM Application
        And I enter data
        Then I logout from the OrangeHRM Application

    @method
    Scenario: Verify Login functionality for the OrangeHRM Application
        Given I launch the chromium browser
        And OTP verification
