import {test, expect} from "@playwright/test"

test.use({

    storageState:"Utils/leaftap.json"
})

test("create Lead",async ({page}) => { 
await page.goto("https://leaftaps.com/opentaps/control/login");

// toBeVisible() checks whether the Logout button is visible on the page
await expect(page.getByRole('button', { name: 'Logout' })).toBeVisible();

// Click the link to navigate to the CRM/SFA application
await page.getByRole('link', { name: 'CRM/SFA' }).click();

// Navigate to the Leads section
await page.locator('//a[text()="Leads"]').click();
})