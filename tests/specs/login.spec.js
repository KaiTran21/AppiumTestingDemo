// ================================
// 5. TEST SPECIFICATIONS
// ================================

// tests/specs/login.spec.js - Login functionality tests

const LoginPage = require('../pageobjects/LoginPage');
const DashboardPage = require('../pageobjects/DashboardPage');

describe('Login Functionality', () => {
  let loginPage;
  let dashboardPage;

  beforeEach(async () => {
    loginPage = new LoginPage();
    dashboardPage = new DashboardPage();
  });

  it('should display login screen correctly', async () => {
    await loginPage.waitForPageLoad();

    // Verify login screen elements
    expect(await loginPage.isLoginTitleVisible()).toBe(true);
    expect(await loginPage.getLoginTitle()).toBe('Welcome Back');

    // Verify input fields are present
    const emailInput = await $(loginPage.selectors.emailInput);
    const passwordInput = await $(loginPage.selectors.passwordInput);
    const loginButton = await $(loginPage.selectors.loginButton);

    expect(await emailInput.isDisplayed()).toBe(true);
    expect(await passwordInput.isDisplayed()).toBe(true);
    expect(await loginButton.isDisplayed()).toBe(true);
  });

  it('should show error for empty fields', async () => {
    await loginPage.waitForPageLoad();
    await loginPage.tapLoginButton();

    // Wait for alert and verify error message
    await browser.pause(1000);

    // Note: Alert handling depends on platform
    // For Android, you might need to handle system alerts differently
    const alertText = await browser.getAlertText();
    expect(alertText).toContain('Please fill in all fields');
    await browser.acceptAlert();
  });

  it('should login successfully with valid credentials', async () => {
    const testEmail = 'testuser@example.com';
    const testPassword = 'password123';

    await loginPage.performLogin(testEmail, testPassword);

    // Wait for navigation to dashboard
    await browser.pause(2000);

    // Verify successful login
    expect(await dashboardPage.isDashboardLoaded()).toBe(true);

    const welcomeMessage = await dashboardPage.getWelcomeMessage();
    expect(welcomeMessage).toContain('Welcome, testuser!');
  });

  it('should navigate to forgot password', async () => {
    await loginPage.waitForPageLoad();
    await loginPage.tapForgotPassword();

    await browser.pause(1000);

    const alertText = await browser.getAlertText();
    expect(alertText).toContain('Password reset functionality');
    await browser.acceptAlert();
  });

  it('should navigate to signup', async () => {
    await loginPage.waitForPageLoad();
    await loginPage.tapSignup();

    await browser.pause(1000);

    const alertText = await browser.getAlertText();
    expect(alertText).toContain('Registration screen');
    await browser.acceptAlert();
  });
});
