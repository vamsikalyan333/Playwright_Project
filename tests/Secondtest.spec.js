const {test, expect} = require('@playwright/test');

test('Practise', async({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    //const title = page.getByText('ADIDAS ORIGINAL', { exact: true })

    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    console.log(await page.title());

    await page.locator('#userEmail').fill("rajathegreat@gmail.com");
    await page.locator('#userPassword').fill("Vamsi@818");
    await page.locator('#login').click();
    await page.waitForLoadState('networkidle');
    const alltitles = await page.locator('.card-body b').allTextContents();
    console.log(alltitles);

});
    
    test('Assertion', async({browser})=>
    {
        const context = await browser.newContext();
        const page = await context.newPage();
        const dropdown = await page.locator('select.form-control');
        await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

        
        console.log(await page.title());

        await page.locator('#username').fill("rahulshettyacademy");
        await page.locator('#password').fill("Learning@830$3mK2");

        await page.locator('.checkmark').nth(1).click();
        await page.locator('#okayBtn').click();
        await dropdown.selectOption('consult');
        await page.locator('#terms').click();
        console.log(page.locator('#terms').isChecked());
        await expect(page.locator('#terms')).toBeChecked();
        await page.locator('#terms').uncheck();
        expect(await page.locator('#terms').isChecked()).toBeFalsy();
        await page.pause();
    });
    