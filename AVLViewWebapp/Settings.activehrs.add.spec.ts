import { test, expect, Browser, Page, Locator } from '@playwright/test';
import {webkit, chromium, firefox} from 'playwright';

test('setting activehrs add test', async ({ page }) => {
  await page.goto('https://stage.avlview.com/#/');
  await page.getByRole('textbox', { name: 'User Name / Email ID' }).click();
  await page.getByRole('textbox', { name: 'User Name / Email ID' }).fill('mraj@mapview.co.in');
  await page.getByRole('textbox', { name: 'shh...' }).click();
  await page.getByRole('textbox', { name: 'shh...' }).fill('123456789');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.locator('.max_more').click();
  await page.getByRole('banner').getByRole('link', { name: 'Settings' }).click();
  await page.getByText('Manage').nth(1).click();
  await page.getByText('+').click();
  // Create new active hours
  await page.getByRole('textbox', { name: 'Morning shift - Drivers' }).click();
  await page.getByRole('textbox', { name: 'Morning shift - Drivers' }).fill('Shifts new 12 nov 25(Active hours)');
  await page.locator('.custom-checkbox_04').click();
  await page.getByRole('button', { name: 'SAVE' }).click();
  await expect(page.locator('#yellowMessageBar')).toContainText('You just added new Active Hours');

  // Create new Working hours
  await page.getByText('+').click();
  await page.getByRole('textbox', { name: 'Morning shift - Drivers' }).click();
  await page.getByRole('textbox', { name: 'Morning shift - Drivers' }).fill('Shifts new 12 nov 25(Working hours)');
  await page.getByRole('link', { name: 'Working Hours' }).click();
  await page.getByRole('button', { name: 'SAVE' }).click();
  await expect(page.locator('#yellowMessageBar')).toContainText('You just added new Working Hours');
 // await page.getByText('Shifts 12 nov 25(Active h...').click();
 // await page.locator('.edit').click();
 // await page.locator('.close_btn_abs1').click();
 
  await page.locator('.max_more').click();
  await page.locator('a').filter({ hasText: 'Sign Out' }).click();
  page.close();

});