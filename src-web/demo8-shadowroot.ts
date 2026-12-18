
//shadowroot element - xpath won't work
import { chromium, firefox } from "playwright";


const browser = await chromium.launch({ channel: "chrome", headless: false });
const context = await browser.newContext();
const page = await context.newPage();
await page.goto("https://www.salesforce.com/in/sales/free-trial/ee/");


await page.locator("css=input[name='firstName']").fill("jack");
await page.locator("css=input[name='lastName']").fill("jack");

await page.waitForTimeout(5000);
await browser.close();