import { test, expect } from '@playwright/test';

test('setting activehrs delet test', async ({ page }, testInfo ) => {

  testInfo.setTimeout(testInfo.timeout + 1200000);

  await test.step('Open the and validating url',async () => {

      await page.goto('https://stage.avlview.com/#/');

  });

  await test.step('entering Email and password',async () => {

    await page.getByRole('textbox', { name: 'User Name / Email ID' }).click();
    await page.getByRole('textbox', { name: 'User Name / Email ID' }).fill('mraj@mapview.co.in');
    await page.getByRole('textbox', { name: 'shh...' }).click();
    await page.getByRole('textbox', { name: 'shh...' }).fill('123456789');

  });
  
  await test.step('Sign in the appliation with valid user name',async () => {

    await page.getByRole('button', { name: 'Sign In' }).click();

  });

  await test.step('Move to more tab and select settings screen',async () => {

    await page.locator('.max_more').click();
    await page.getByRole('banner').getByRole('link', { name: 'Settings' }).click();

  });

  await test.step('Open Office Hours settings Organization section',async () => {

    await page.getByText('Manage').nth(1).click();

  });
  
  await test.step('Screen short on Office hour screen',async () => {
    
    //testInfo.setTimeout(testInfo.timeout + 30000);
    
    //const screenshot = await page.screenshot();
    await page.waitForTimeout(5000);
    await page.screenshot({path: "screenshort/offihrlistscreen.png"});
    await testInfo.attach('offihrlistscreen', { body: await page.screenshot(), contentType: 'image/png' });

  });
  
  //create new workhours
 
 await test.step('Create new Work Hours and screenshort on Office hour screen',async () => {
   
    
    await page.getByText('+').click();
    await page.getByRole('textbox', { name: 'Morning shift - Drivers' }).click();
    await page.getByRole('textbox', { name: 'Morning shift - Drivers' }).fill('abc new');
    await page.getByRole('button', { name: 'SAVE' }).click();
    await expect(page.locator('#yellowMessageBar')).toContainText('You just added new Active Hours');
    
    
    await page.waitForTimeout(6000);
    await page.screenshot({path: "screenshort/offihrlistscreenafteradd.png"});
    await testInfo.attach('offihrlistscreenafteradd', { body: await page.screenshot(), contentType: 'image/png' });

  });

  await test.step('Delete newly added work hours from lists and print screen',async () => {
    
    await page.getByText('abc new').click();
  //await expect(page.locator('.delete')).toContainText('You just added new Active Hours');
    await page.locator('.delete').click();
    await page.getByText('Confirm').click();
  //await page.getByText('test new 1').locator('Confirm').click();
    await expect(page.locator('#yellowMessageBar')).toContainText('You just deleted a previously defined office hours shift.');
  
    await page.waitForTimeout(6000);
    await page.screenshot({path: "screenshort/offihrlistscreenafterdelete.png"});
    await testInfo.attach('offihrlistscreenafterdelete', { body: await page.screenshot(), contentType: 'image/png' });

  });

  await test.step('Sign out and closing the browser',async () => {

    await page.locator('.max_more').click();
    await page.locator('a').filter({ hasText: 'Sign Out' }).click();
    page.close();
  });
});