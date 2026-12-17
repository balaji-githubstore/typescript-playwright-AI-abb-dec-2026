import { chromium } from "playwright";

const browser=await chromium.launch({channel:"chrome",headless:false});
const context=await browser.newContext();
const page=await context.newPage();

await page.goto("https://opensource-demo.orangehrmlive.com/");

// trigger popup event in the background so it will check for any new tab or window. do not use await
const promisePage=page.waitForEvent("popup");

// click on element that opens new tab or window
await page.locator("xpath=//a[contains(text(),'OrangeHRM')]").click();

// wait for popup event method to complete and return the promised page (new tab)
const page2=await promisePage;

await page2.locator("xpath=(//a[text()='Book a Free Demo'])[1]").click();

await page2.locator("xpath=//button[text()='Allow all']").click();

await page2.locator("xpath=//input[@id='Form_getForm_FullName']").fill("john");


//hardcode pause for 5s before closing the browser
await page.waitForTimeout(5000);
await browser.close();

