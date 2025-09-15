const LoginPage = require('../pageobjects/LoginPage');
const DashboardPage = require('../pageobjects/DashboardPage');

describe('Dashboard Functionality', () => {
  let loginPage;
  let dashboardPage;

  beforeEach(async () => {
    loginPage = new LoginPage();
    dashboardPage = new DashboardPage();

    // Login before each dashboard test
    await loginPage.performLogin('testuser@example.com', 'password123');
    await browser.pause(2000);
  });

  it('should display dashboard elements correctly', async () => {
    await dashboardPage.waitForPageLoad();

    // Verify all dashboard elements are visible
    const welcomeTitle = await $(dashboardPage.selectors.welcomeTitle);
    const successIcon = await $(dashboardPage.selectors.successIcon);
    const profileButton = await $(dashboardPage.selectors.profileButton);
    const settingsButton = await $(dashboardPage.selectors.settingsButton);
    const logoutButton = await $(dashboardPage.selectors.logoutButton);

    expect(await welcomeTitle.isDisplayed()).toBe(true);
    expect(await successIcon.isDisplayed()).toBe(true);
    expect(await profileButton.isDisplayed()).toBe(true);
    expect(await settingsButton.isDisplayed()).toBe(true);
    expect(await logoutButton.isDisplayed()).toBe(true);
  });

  it('should handle profile button tap', async () => {
    await dashboardPage.waitForPageLoad();
    await dashboardPage.tapProfileButton();

    await browser.pause(1000);

    const alertText = await browser.getAlertText();
    expect(alertText).toContain('Profile screen');
    await browser.acceptAlert();
  });

  it('should handle settings button tap', async () => {
    await dashboardPage.waitForPageLoad();
    await dashboardPage.tapSettingsButton();

    await browser.pause(1000);

    const alertText = await browser.getAlertText();
    expect(alertText).toContain('Settings screen');
    await browser.acceptAlert();
  });

  it('should logout successfully', async () => {
    await dashboardPage.waitForPageLoad();
    await dashboardPage.tapLogoutButton();

    // Wait for navigation back to login
    await browser.pause(1000);

    // Verify we're back on login screen
    expect(await loginPage.isLoginTitleVisible()).toBe(true);
  });
});
