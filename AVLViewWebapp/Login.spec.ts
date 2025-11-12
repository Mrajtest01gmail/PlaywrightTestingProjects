import { test, expect, Browser, Page, Locator} from '@playwright/test';
import {webkit, chromium, firefox} from 'playwright';

test('login test',async()=>{

const browser:Browser = await firefox.launch({headless: false});
const page:Page = await browser.newPage();
await page.goto("https://stage.avlview.com");

const emailid:Locator = await page.locator("[id= 'blinkLogInText']");
const password:Locator = await page.locator("[id= 'password']");
const signinButton:Locator = await page.locator("[value= 'Sign In']");

await emailid.fill("mraj@mapview.co.in");
await password.fill("123456789");
await signinButton.click();

// title match
//const title = await page.title();
//console.log("Home Page title :", title);

// Url match
const dashurl = await page.url();
console.log("Dashboard url :", dashurl);

await page.screenshot({path: 'dashboard.png'});
expect(dashurl).toBe
await page.locator('.max_more').click();
await page.locator('a').filter({ hasText: 'Sign Out' }).click();('https://stage.avlview.com/#/');

browser.close();

});
