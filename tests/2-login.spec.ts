import { test, expect } from "@playwright/test";

import { validLoginData, invalidLoginData } from "./../utils/data-source.js";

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

    // for loop

    test("verify invalid login", async ({ page }) => {

        await page.goto("https://demo.openemr.io/b/openemr/");
        await page.locator("xpath=//input[@id='authUser']").fill("john");
        await page.locator("xpath=//input[@id='clearPass']").fill("pass123");
        await page.locator("xpath=//select[@name='languageChoice']").selectOption({ label: "English (Indian)" });
        await page.locator("xpath=//button[@id='login-button']").click();

        // assert the error - Invalid username or password
        await expect(page.locator("xpath=//p[contains(text(),'Invalid')]")).toHaveText("Invalid username or password");
    });

});