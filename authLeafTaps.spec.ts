import {test, expect} from "@playwright/test"

test("create Lead",async ({page}) => { 
// Launch LeafTaps application by navigating to the given URL
await page.goto("http://leaftaps.com/opentaps/control/main");

// Locate the username input field using XPath and enter the username
await page.locator('//input[@id="username"]').fill('demoCSR2');

// Locate the password input field using XPath and enter the password
await page.locator('//input[@id="password"]').fill('crmsfa');

// Locate the submit button using XPath and click it to log in
await page.locator('//input[@type="submit"]').click();

await page.context().storageState({path:'Utils/leaftap.json'})

})