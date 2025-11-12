import { test, expect, Browser, Page, Locator } from '@playwright/test';
import {webkit, chromium, firefox} from 'playwright';

test('setting department test', async () => {

  const browser:Browser = await firefox.launch({headless: false});
  const page:Page = await browser.newPage();
  await page.goto("https://stage.avlview.com");

  
  await page.getByRole('textbox', { name: 'User Name / Email ID' }).click();
  await page.getByRole('textbox', { name: 'User Name / Email ID' }).fill('mraj@mapview.co.in');
  await page.getByRole('textbox', { name: 'shh...' }).click();
  await page.getByRole('textbox', { name: 'shh...' }).fill('123456789');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.locator('.max_more').click();
  await page.getByRole('banner').getByRole('link', { name: 'Settings' }).click();
  await page.getByText('ManageOrganization').click();
  await page.locator('.ps__thumb-y').first().click();
  await page.locator('.ps__thumb-y').first().click();
  await page.getByRole('link').filter({ hasText: /^$/ }).nth(1).click();
  await page.locator('ng-select').filter({ hasText: 'Please choose a node type to' }).getByRole('textbox').dblclick();
  await page.getByRole('option', { name: 'Department' }).click();
  await page.getByRole('textbox').nth(2).click();
  await page.getByRole('textbox').nth(2).fill('Test New Dep121125');
  await page.locator('ng-select').filter({ hasText: 'Please choose working hours' }).getByRole('textbox').click();
  await page.getByLabel('Options list').getByText('All days').click();
  await page.getByRole('button', { name: 'SAVE' }).click();

  await page.locator('.max_more').click();
  await page.locator('a').filter({ hasText: 'Sign Out' }).click();

  browser.close();

});