import { BasePage } from './BasePage';
import { Locator, Page } from '@playwright/test';

export class LoginPage extends BasePage {
  readonly usernameLocator: Locator;
  readonly passwordLocator: Locator;
  readonly loginButtonLocator: Locator;
  readonly menuButtonLocator: Locator;
  readonly logoutLinkLocator: Locator;
  
  constructor(page: Page) {
    super(page);
    this.usernameLocator = page.locator('#user-name');
    this.passwordLocator = page.locator('#password');
    this.loginButtonLocator = page.locator('#login-button');
    this.menuButtonLocator = page.locator('#react-burger-menu-btn');
    this.logoutLinkLocator = page.locator('#logout_sidebar_link');
  }

  async gotoLoginPage() {
    await this.page.goto('/');
  }

  async loginUser(userData: { login: string; password: string }) {
    await this.usernameLocator.fill(userData.login);
    await this.passwordLocator.fill(userData.password);
    await this.loginButtonLocator.click();
  }

  async isLoggedIn() {
    return !this.page.isClosed() && (await this.menuButtonLocator.isVisible());
  }

  async logout() {
    await this.menuButtonLocator.click();
    await this.logoutLinkLocator.click();
  }
}
