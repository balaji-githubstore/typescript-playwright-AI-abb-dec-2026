import { test, expect } from "@playwright/test";

import { validLoginData, invalidLoginData } from "./../utils/data-source.js";

// data driven using typescript file (data-source.ts)
test.describe("verify login functionality", () => {

    for (let { username, password, languageLabel, expectedValue } of validLoginData) {
        test(`verify valid login ${username}`, async ({ page }) => {

            await page.goto("https://demo.openemr.io/b/openemr/");
            await page.locator("xpath=//input[@id='authUser']").fill(username);
            await page.locator("xpath=//input[@id='clearPass']").fill(password);
            await page.locator("xpath=//select[@name='languageChoice']").selectOption({ label: languageLabel });
            await page.locator("xpath=//button[@id='login-button']").click();

            // assert the text - Calendar
            await expect(page.locator("xpath=//span[text()='Calendar']")).toHaveText(expectedValue);
        });
    }

    for (let { username, password, languageLabel, expectedError } of invalidLoginData) {

        test(`verify invalid login ${username}`, async ({ page }) => {

            await page.goto("https://demo.openemr.io/b/openemr/");
            await page.locator("xpath=//input[@id='authUser']").fill(username);
            await page.locator("xpath=//input[@id='clearPass']").fill(password);
            await page.locator("xpath=//select[@name='languageChoice']").selectOption({ label: languageLabel });
            await page.locator("xpath=//button[@id='login-button']").click();

            // assert the error - Invalid username or password
            await expect(page.locator("xpath=//p[contains(text(),'Invalid')]")).toHaveText(expectedError);
        });
    }

    test("verify Acknowledgments, Licensing and Certification link opens", async ({ page }) => {

        await page.goto("https://demo.openemr.io/b/openemr/");

        // the link opens in a new tab
        const [popup] = await Promise.all([
            page.waitForEvent("popup"),
            page.getByRole("link", { name: "Acknowledgments, Licensing and Certification" }).click(),
        ]);

        await popup.waitForLoadState();
        await expect(popup).toHaveURL(/acknowledge_license_cert\.html$/);
        await expect(popup).toHaveTitle("Acknowledgments, Licensing and Certification");
    });

});