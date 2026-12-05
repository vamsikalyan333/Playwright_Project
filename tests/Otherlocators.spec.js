
const {test, expect} = require('@playwright/test');

test('Different selector methods', async({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    const assert= expect.configure(9000);
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByRole("textbox").first().fill("VamsiKalyanReddy");
    await page.getByRole("textbox").nth(1).fill("Vamsi@gmail.com");
    await page.getByPlaceholder("password").fill("Testing123");
    await page.getByText("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByText("Student").nth(1).click();
    await page.getByRole("button", {name: "Submit"}).click();
    await expect(page.getByText(" The Form has been submitted successfully!.")).toBeVisible();
    console.log(" The Form has been submitted successfully!.");
    await page.getByText("Shop").click();
    
    await page.getByRole(".col-lg-3.col-md-6.mb-3").filter({hasText: "Nokia Edge"})
    .getByRole("button").click();
    await page.getByRole('button',{name: "Checkout"}).click();



    await page.pause();
});


    test.only('Second Website', async({page})=>
{
    page.setDefaultTimeout(35000);

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.getByPlaceholder('email@example.com').fill("rajathegreat@gmail.com");
    await page.getByPlaceholder('enter your passsword').fill("Vamsi@818");
    await page.getByRole('button', {name: 'Login'}).click();
    //await page.getByRole('link', {name: "🎯 I'll help you prepare for your next QA job — Explore the QA Career Accelerator."}).click();
    
    await page.locator('.card-body').filter({hasText: "ZARA COAT 3"}).
    getByRole('button',{name: "Add To Cart"}).click();
    await page.getByRole("checkbox").nth(1).click();
});

