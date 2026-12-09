
import { test, expect } from "@playwright/test" // Import test runner and assertion methods from Playwright

test('assertion Activity', async ({ page }) => { // Create a test and receive the browser page fixture

    // Navigate to the LeafGround input page
    await page.goto('https://www.leafground.com/input.xhtml')

    // Verify that the textbox with placeholder Disabled is disabled
    await expect(page.getByPlaceholder('Disabled')).toBeDisabled()

    // Locate the textbox using its accessible name Username
    let uName = page.getByRole('textbox', { name: 'Username' })

    // Verify that the Username textbox is editable
    await expect(uName).toBeEditable()

    // Enter Aravind into the Username textbox
    await uName.fill('Aravind')

    // Perform a soft assertion to verify that the Babu Manickam textbox is disabled without stopping the test on failure
    await expect.soft(page.getByRole('textbox', { name: 'Babu Manickam' })).toBeDisabled()

    // Locate the textbox whose current value is Chennai
    let country = page.locator('[value="Chennai"]')

    // Clear the existing value Chennai and enter India
    await country.fill('India')

})


