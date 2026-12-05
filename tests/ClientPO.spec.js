const {test, expect} = require('@playwright/test');
const {loginPage} = require('../PageObject/LoginPage');

test.only('Practise', async({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    console.log(await page.title());

    await page.locator('#userEmail').fill("rajathegreat@gmail.com");
    await page.locator('#userPassword').fill("Vamsi@818");
    await page.locator('#login').click();


    await page.locator('.btn.w-10.rounded').nth(1).click();
    await page.locator('.btn.btn-custom').nth(2).click();
    const cart = await page.locator('.btn.btn-custom');
    console.log('cart');
    
    await page.locator('.btn.btn-primary').nth(2).click();
    const details = page.locator('.input.txt.text-validated');
    await details.nth(0).clear();
    await details.nth(0).fill('123456781234');
    await details.nth(1).clear();
    await details.nth(1).fill('rajathegreat@gmail.com');
    await details.nth(2).clear();
    await page.locator("[placeholder*='Country']").pressSequentially('ind', {delay:100});
    await page.locator('.ta-item.list-group-item.ng-star-inserted').nth(1).click();

    const expiryMonth = page.locator('select.input.ddl').nth(0);
    const expiryYear = page.locator('select.input.ddl').nth(1);
    await expiryMonth.selectOption('03');
    await expiryYear.selectOption('23');
    const cvv = page.locator('input.input.txt').nth(1);
    await cvv.fill('123');
    const nameoncard = page.locator('input.input.txt').nth(2);
    await nameoncard.fill('Vamsi');
    const applycoupon = page.locator('input.input.txt').nth(3);
    await applycoupon.fill('rahulshettyacademy');
    await page.locator('.btn.btn-primary.mt-1').click();
    await page.locator('.btnn.action__submit.ng-star-inserted').click();
    await expect(page.locator(".hero-primary")).toHaveText(' Thankyou for the order. ');
    const orderid = await page.locator('.em-spacer-1 .ng-star-inserted').toHaveText();
    console.log('orderid');


    await page.pause();
});