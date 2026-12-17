import { chromium } from "playwright";

const browser=await chromium.launch({channel:"chrome",headless:false});
const context=await browser.newContext();
const page=await context.newPage();

// change default test timeout from 30s
// page.setDefaultTimeout(50000);

await page.goto("https://orangehrm.com/book-a-free-demo");

await page.locator("xpath=//button[text()='Allow all']").click();

await page.locator("xpath=//input[@id='Form_getForm_FullName']").fill("john");
await page.locator("xpath=//input[@id='Form_getForm_Email']").fill("john@gmail.com");
// enter phonenumber - 8989898
await page.locator("xpath=//input[@id='Form_getForm_Contact']").fill("7878787");


await page.locator("xpath=//select[@name='NoOfEmployees']").selectOption({label:"11 - 50"});
// select country as Algeria
await page.locator("xpath=//select[@id='Form_getForm_Country']").selectOption({label:"Algeria"});

// click on get a free demo
await page.locator("xpath=//input[@value='Get a Free Demo']").click();


//hardcode pause for 5s before closing the browser
await page.waitForTimeout(5000);
await browser.close();

