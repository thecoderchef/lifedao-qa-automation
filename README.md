Overview

This Playwright test suite validates the login functionality for the LifeDAO UAT web application (https://uat.thelifedao.io/app/sign-in).
It covers both positive and negative authentication scenarios to ensure proper handling of user credentials and UI responses.

Test Scenarios

Successful Login
Verifies that valid user credentials allow access to the dashboard.
Confirms that key dashboard elements (e.g., Open Wallet, Dashboard, Pioneers, Metrics) are visible after authentication.

Invalid Credentials
Attempts login with incorrect email and password combinations.
Ensures the application displays an appropriate error message.

Empty Fields Validation
Tests the form submission without providing credentials.
Confirms that validation messages are displayed for required fields.

Key Features

Built using Playwright Test for modern browser automation.

Includes clear, reusable locators for maintainability.

Uses assertions to validate both page navigation and visible UI elements.

Captures screenshots for each test result (success, failure, or validation).