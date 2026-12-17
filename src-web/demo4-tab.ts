import { chromium } from "playwright";

const browser=await chromium.launch({channel:"chrome",headless:false});
const context=await browser.newContext();
const page=await context.newPage();

await page.goto("https://playwright.dev/");

const promisePage=page.waitForEvent("popup");
await page.locator("xpath=//a[@aria-label='Discord server']").click();
const discardPage=await promisePage;

// in the new tab of discor page - click on Log in
discardPage.locator("xpath=(//a[text()='Log In'])[2]").click();
// enter mail id as john@gmail.com

await page.waitForTimeout(5000);
await browser.close();
