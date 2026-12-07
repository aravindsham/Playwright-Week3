import {test, expect} from "@playwright/test"

test("create Lead",async ({page}) => { 

// Launch LeafTaps application by navigating to the given URL
await page.goto("http://leaftaps.com/opentaps/control/main");

// Locate the username input field using XPath and enter the username
await page.locator('//input[@id="username"]').fill('Demosalesmanager');

// Locate the password input field using XPath and enter the password
await page.locator('//input[@id="password"]').fill('crmsfa');

// Locate the submit button using XPath and click it to log in
await page.locator('//input[@type="submit"]').click();

// toBeVisible() checks whether the Logout button is visible on the page
await expect(page.getByRole('button', { name: 'Logout' })).toBeVisible();

// Click the link to navigate to the CRM/SFA application
await page.getByRole('link', { name: 'CRM/SFA' }).click();

// Navigate to the Leads section
await page.locator('//a[text()="Leads"]').click();

// Verify that the Leads page is displayed successfully
await expect(page.locator('//div[@id="sectionHeaderTitle_leads"]')).toBeVisible();

// Navigate to the Create Lead page by clicking the Create Lead link
await page.locator('//a[text()="Create Lead"]').click();

// Enter the company name in the Company Name field
await page.locator('//input[@id="createLeadForm_companyName"]').fill('Infinity');

// Enter the first name in the First Name field
await page.locator('//input[@id="createLeadForm_firstName"]').fill('Aravind');

// Enter the last name in the Last Name field
await page.locator('//input[@id="createLeadForm_lastName"]').fill('Dhaks');

// Enter the personal title in the Personal Title field
await page.locator('//input[@id="createLeadForm_personalTitle"]').fill('Mr');

// Enter the general professional title in the General Prof Title field
await page.locator('//input[@id="createLeadForm_generalProfTitle"]').fill('Lead');

// Enter the annual revenue in the Annual Revenue field
await page.locator('//input[@name="annualRevenue"]').fill('1000000');

// Enter the department name in the Department Name field
await page.locator('//input[@id="createLeadForm_departmentName"]').fill('Computer Science');

// Enter the primary phone number in the Primary Phone Number field
await page.locator('//input[@id="createLeadForm_primaryPhoneNumber"]').fill('+919998887770');

// Submits the form and creates the new lead
await page.locator('//input[@name="submitButton"]').click();

});