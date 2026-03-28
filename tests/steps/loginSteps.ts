import {test, expect, Page} from '@playwright/test'
import { LoginPOM } from '../pages/loginPOM';
import { createBdd } from 'playwright-bdd';
const {Given, When, Then, Before} = createBdd();
Given('User is on login page', async ({page}) => {
    await page.goto("https://saucedemo.com");
});

When('User enters username', async ({page}) => {
  await page.locator('#user-name').fill('standard_user')
});

When('user enter password', async ({page}) => {
 await page.locator('#password').fill('secret_sauce')
});

When('user clicks on login button', async ({page}) => {
    await page.locator('#login-button').click();
});

Then('User is logged in successfully', async ({page}) => {
    const actualURL = page.url();
    await expect((actualURL)).toBe('https://www.saucedemo.com/inventory.html')
  
});

Then('User is able to navigate to product page', async ({page}) => {
    let actualTitle = await page.getByText("Products").textContent();
    await expect.soft(page.url()).toBe("https://www.saucedemo.com/inventory.html")
    await expect(actualTitle).toBe("Products");
});

When('User enters locked username', async ({page}) => {
  await page.locator('#user-name').fill('locked_out_user');
  await page.waitForTimeout(7000);
});

Then('User gets an error message', async ({page}) => {
    await expect(page.locator("h3[data-test='error']")).toHaveText("Epic sadface: Sorry, this user has been locked out.");

});

Then('User is back on login page', async ({page}) => {
  await page.goto("https://saucedemo.com");
});
When('User enters invalid username', async ({page}) => {
  await page.locator('#user-name').fill('ABCD');
});

When('user enter invalid password', async ({page}) => {
    await page.locator('#password').fill('secret');
});

Then('User gets an error message as on user found', async ({page}) => {
    await expect(page.locator("h3[data-test='error']")).toHaveText("Epic sadface: Username and password do not match any user in this service")
});