import { chromium, firefox } from "playwright";


const browser = await chromium.launch({ channel: "chrome", headless: false });
const context = await browser.newContext();
const page = await context.newPage();
await page.goto("https://app.thetestingacademy.com/playwright/frames/");

const vehicleFrame=await page.frameLocator("xpath=//iframe[@name='vehicle-form']")

await vehicleFrame.locator("xpath=//input[@name='vehicleName']").fill("tata");
await vehicleFrame.locator("xpath=//input[@name='ownerName']").fill("jack");

await page.waitForTimeout(5000);
await browser.close();
