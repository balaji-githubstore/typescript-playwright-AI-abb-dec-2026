import { chromium } from "playwright";

const browser=await chromium.launch({channel:"chrome",headless:false});
const context=await browser.newContext();
const page=await context.newPage();


await page.goto("https://orangehrm.com/book-a-free-demo");

// get title and print
const actualTitle=await page.title();
console.log(actualTitle);


await page.waitForTimeout(5000);
await browser.close();

