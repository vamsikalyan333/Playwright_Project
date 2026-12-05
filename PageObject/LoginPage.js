class LoginPage{

constructor(page)
{
    this.page = page;
    this.signInbutton = page.locator("[value='login']");
    this.username = page.locator('#userEmail');
    this.password = page.locator('#userPassword');

}

async goto()
{
    await this.page.goto('https://rahulshettyacademy.com/client/#/auth/login');

}

async validLogin(username, password)
{
    await this.username.fill(username);
    await this.password.fill(password);
    await this.signInbutton.click();

}

}
module.exports = {LoginPage};