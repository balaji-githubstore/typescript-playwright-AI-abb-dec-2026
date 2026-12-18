import { chromium, firefox } from "playwright";


const browser = await chromium.launch({ channel: "chrome", headless: false });
const context = await browser.newContext();
const page = await context.newPage();
await page.goto("https://www.nasscom.in/nasscom-membership");

// in playwright browsers - alerts are autohandled. we can override the default behaviour by using page.on

// use dialog event to override the default behaviour of alert
page.on("dialog", async (dialog) => {
    const actualMessage = dialog.message();
    console.log(actualMessage);
    await dialog.accept();
});

await page.locator("xpath=//a[text()='Calculate Fee']").click();

await page.locator("xpath=//a[text()='Calculate Fee']").click();

await page.locator("xpath=//a[text()='Calculate Fee']").click();

await page.waitForTimeout(5000);
await browser.close();
