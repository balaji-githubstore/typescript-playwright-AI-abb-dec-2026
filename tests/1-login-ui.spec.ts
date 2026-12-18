import { test, expect } from "@playwright/test";


test.describe("login UI tests", () => {

    test("verify title", async ({ page }) => {
        await page.goto("");
        await expect(page).toHaveTitle("OpenEMR Login");
    });

    test("verify header", async ({ page }) => {
        await page.goto("");
        // assert the header - The most popular open-source Electronic Health Record and Medical Practice Management solution.

        await expect(page.locator("xpath=//p[contains(text(),'most popular')]"))
            .toHaveText("The most popular open-source Electronic Health Record and Medical Practice Management solution.");
    });

    test("verify placeholder", async ({ page }) => {
        await page.goto("");

        await expect(page.locator("xpath=//input[@id='authUser']")).toHaveAttribute("placeholder", "Username");
        await expect(page.locator("xpath=//input[@id='clearPass']")).toHaveAttribute("placeholder", "Password");
    });
    
    test("verify acknowledgments link text", async ({ page }) => {
        await page.goto("");
        await expect(page.getByRole("link", { name: "Acknowledgments, Licensing and Certification" }))
            .toHaveText("Acknowledgments, Licensing and Certification");
    });
});

