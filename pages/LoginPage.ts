
import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {

    readonly page: Page;

    readonly username: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {

        this.page = page;

        this.username = page.locator('#username');

        this.password = page.locator('#password');

        this.loginButton = page.locator('#login > button');

        this.errorMessage = page.locator('.error-message');

    }

    async navigateToLogin() {

        await this.page.goto('https://the-internet.herokuapp.com/login');

    }

    async login(user: string, pass: string) {

        await this.username.fill(user);

        await this.password.fill(pass);

        await this.loginButton.click();

    }

    async verifyErrorMessage(message: string) {

        await expect(this.errorMessage).toHaveText(message);

    }

}
