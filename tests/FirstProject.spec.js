const { test, expect } = require("@playwright/test");

test('FirstProject', async({browser})=>
{
   const context = await browser.newContext();
   const page = await context. newPage();
   const password = page.locator('#password');
   const signIn = page.locator('#signInBtn');
   
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    //css, seectors it will identify elements in web page.
    await page.locator('#username').fill("rahulshettyacademy");
    await password.fill("Learning@830$32")
    await signIn.click();
    
    console.log(await page.locator("[style*='block']").textContent());
    await expect( page.locator("[style*='block']")).toContainText("Incorrect");

    await password.fill("Learning@830$3mK2")
    await signIn.click();
    console.log(await page.locator(".card-body a").first().textContent());
    console.log(await page.locator(".card-body a").nth(2).textContent());

    //await page.locator('.list-group-item ').first().click();
});


test('FirstProject1', async({page})=>
{

    await page.goto("https://google.com/");
    console.log(await page.title());
    await expect(page).toHaveTitle("Google");
});


