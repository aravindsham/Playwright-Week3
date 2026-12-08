import {test,expect} from "@playwright/test"

test('learn select dropdown',async ({page}) => {

// Navigate to the Telerik contact page
await page.goto('https://www.telerik.com/contact')

// Wait until the HTML document has been completely load
await page.waitForLoadState("domcontentloaded")

// Select the dropdown option using its value attribute
await page.locator('#Dropdown-1').selectOption({value:"General Inquiries"})

// Verify that the selected dropdown value is General Inquiries
await expect(page.locator('#Dropdown-1')).toHaveValue("General Inquiries");

// Select the dropdown option using its visible label
await page.locator('#Dropdown-2').selectOption({label:"DevCraft"})

// Verify that the selected dropdown value is DevCraft
await expect(page.locator('#Dropdown-2')).toHaveValue("DevCraft");

// Select the Afghanistan option from the Country dropdown using its index (index starts from 0)
await page.locator('#Country-1').selectOption({index:2})

// Verify that the selected country value is Afghanistan
await expect(page.locator('#Country-1')).toHaveValue("Afghanistan");

})