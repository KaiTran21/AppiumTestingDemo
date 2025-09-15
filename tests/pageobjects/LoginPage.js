class LoginPage {
  constructor() {
    this.selectors = {
      appLogo: '~app-logo',
      loginTitle: '~login-title',
      emailInput: '~email-input',
      passwordInput: '~password-input',
      loginButton: '~login-button',
      forgotPasswordButton: '~forgot-password-button',
      signupButton: '~signup-button',
    };
  }

  async waitForPageLoad() {
    // Give app time to launch
    await browser.pause(3000);

    try {
      await browser.waitUntil(
        async () => {
          const element = await $(this.selectors.loginTitle);
          return await element.isDisplayed();
        },
        {
          timeout: 10000,
          timeoutMsg: 'Login page did not load within 10 seconds',
          interval: 500, // Check every 500ms instead of default
        },
      );
    } catch (error) {
      // Try alternative selector if accessibility id fails
      console.log('Trying alternative selector strategy...');
      const element = await $('~Welcome Back'); // Try by text
      if (await element.isDisplayed()) {
        return true;
      }
      throw error;
    }
  }

  async enterEmail(email) {
    const emailInput = await $(this.selectors.emailInput);
    await emailInput.waitForDisplayed();
    await emailInput.setValue(email);
  }

  async enterPassword(password) {
    const passwordInput = await $(this.selectors.passwordInput);
    await passwordInput.waitForDisplayed();
    await passwordInput.setValue(password);
  }

  async tapLoginButton() {
    const loginButton = await $(this.selectors.loginButton);
    await loginButton.waitForDisplayed();
    await loginButton.click();
  }

  async tapForgotPassword() {
    const forgotButton = await $(this.selectors.forgotPasswordButton);
    await forgotButton.waitForDisplayed();
    await forgotButton.click();
  }

  async tapSignup() {
    const signupButton = await $(this.selectors.signupButton);
    await signupButton.waitForDisplayed();
    await signupButton.click();
  }

  async isLoginTitleVisible() {
    const title = await $(this.selectors.loginTitle);
    return await title.isDisplayed();
  }

  async getLoginTitle() {
    const title = await $(this.selectors.loginTitle);
    return await title.getText();
  }

  async performLogin(email, password) {
    await this.waitForPageLoad();
    await this.enterEmail(email);
    await this.enterPassword(password);
    await this.tapLoginButton();
  }
}

module.exports = LoginPage;
