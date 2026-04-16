const { test, expect } = require('@playwright/test');
const { getTestData } = require('../utils/excelReader');

const testData = getTestData();
const URL = 'https://automation-demo1.netlify.app/';

// Helper
const runIf = (name) => {
    if (!(name in testData)) return test;
    return testData[name].run ? test : test.skip;
};

// ✅ 1. Login
runIf('Login functionality')('Login functionality', async ({ page }, testInfo) => {
    const data = testData['Login functionality'];

    await page.goto(URL);

    await page.fill('#username', data.username);
    await page.fill('#password', data.password);
    await page.click('text=Login');

    await page.screenshot({ path: `screenshots/${testInfo.title}.png` });
});

// ✅ 2. Enter Name
runIf('Enter name functionality')('Enter name functionality', async ({ page }, testInfo) => {
    const data = testData['Enter name functionality'];

    await page.goto(URL);

    await page.fill('#nameInput', data.name);
    await page.click('text=Submit');

    await expect(page.locator('#nameOutput')).toBeVisible();

    await page.screenshot({ path: `screenshots/${testInfo.title}.png` });
});

// ✅ 3. Dropdown
runIf('Select country dropdown')('Select country dropdown', async ({ page }, testInfo) => {
    const data = testData['Select country dropdown'];

    await page.goto(URL);

    await page.selectOption('#country', data.country);
    await page.click('text=Select');

    await page.screenshot({ path: `screenshots/${testInfo.title}.png` });
});

// ✅ 4. Gender Radio
runIf('Select gender radio button')('Select gender radio button', async ({ page }, testInfo) => {
    const data = testData['Select gender radio button'];

    await page.goto(URL);

    await page.locator(`input[value="${data.gender}"]`).check();

    await page.screenshot({ path: `screenshots/${testInfo.title}.png` });
});

// ✅ 5. Checkbox
runIf('Select skills checkbox')('Select skills checkbox', async ({ page }, testInfo) => {
    await page.goto(URL);

    const checkboxes = page.locator('input[type="checkbox"]');
    await checkboxes.nth(0).check();
    await checkboxes.nth(1).check();
    await checkboxes.nth(2).check();


    await page.screenshot({ path: `screenshots/${testInfo.title}.png` });
});

// ✅ 6. File Upload
runIf('Upload file functionality')('Upload file functionality', async ({ page }, testInfo) => {
    const data = testData['Upload file functionality'];

    await page.goto(URL);

    const input = page.locator('input[type="file"]');

    await input.setInputFiles(data.filePath);

    await expect(input).toHaveValue(/\.pdf/);

    await input.evaluate(el => el.style.border = '3px solid red');

    await page.screenshot({
        path: `screenshots/${testInfo.title}.png`,
        fullPage: true
    });
});

// ✅ 7. Alert
runIf('Handle alert popup')('Handle alert popup', async ({ page }, testInfo) => {
    await page.goto(URL);

    let alertText = '';

    page.on('dialog', async dialog => {
        alertText = dialog.message();
        await dialog.accept();
    });

    await page.click('button:has-text("Click Alert")');

    await page.waitForTimeout(500);

    expect(alertText).toContain("Alert");

    await page.screenshot({
        path: `screenshots/${testInfo.title}.png`,
        fullPage: true
    });
});

// ✅ 8. Modal
runIf('Open modal popup')('Open modal popup', async ({ page }, testInfo) => {
    await page.goto(URL);

    await page.click('text=Open Popup');
    await expect(page.locator('#modal')).toBeVisible();

    await page.screenshot({ path: `screenshots/${testInfo.title}.png` });
});

// ✅ 9. Counter
runIf('Counter increment')('Counter increment', async ({ page }, testInfo) => {
    const data = testData['Counter increment'];

    await page.goto(URL);

    for (let i = 0; i < data.counterClicks; i++) {
        await page.click('text=Click Me');
    }

    await expect(page.locator('#count')).not.toHaveText('0');

    await page.screenshot({ path: `screenshots/${testInfo.title}.png` });
});

// ✅ 10. Table
runIf('Validate table data')('Validate table data', async ({ page }, testInfo) => {
    await page.goto(URL);

    const table = page.locator('table');

    await expect(table).toBeVisible();
    await table.scrollIntoViewIfNeeded();

    await expect(page.locator('text=Akash')).toBeVisible();

    await page.screenshot({
        path: `screenshots/${testInfo.title}.png`,
        fullPage: true
    });
});