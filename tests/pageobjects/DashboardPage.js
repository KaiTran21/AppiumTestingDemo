class DashboardPage {
  constructor() {
    this.selectors = {
      welcomeTitle: '~welcome-title',
      dashboardSubtitle: '~dashboard-subtitle',
      successIcon: '~success-icon',
      profileButton: '~profile-button',
      settingsButton: '~settings-button',
      logoutButton: '~logout-button',
    };
  }

  async waitForPageLoad() {
    await browser.waitUntil(
      async () => await $(this.selectors.welcomeTitle).isDisplayed(),
      {
        timeout: 15000,
        timeoutMsg: 'Dashboard page did not load within 15 seconds',
      },
    );
  }

  async getWelcomeMessage() {
    const welcomeTitle = await $(this.selectors.welcomeTitle);
    await welcomeTitle.waitForDisplayed();
    return await welcomeTitle.getText();
  }

  async tapProfileButton() {
    const profileButton = await $(this.selectors.profileButton);
    await profileButton.waitForDisplayed();
    await profileButton.click();
  }

  async tapSettingsButton() {
    const settingsButton = await $(this.selectors.settingsButton);
    await settingsButton.waitForDisplayed();
    await settingsButton.click();
  }

  async tapLogoutButton() {
    const logoutButton = await $(this.selectors.logoutButton);
    await logoutButton.waitForDisplayed();
    await logoutButton.click();
  }

  async isWelcomeTitleVisible() {
    const title = await $(this.selectors.welcomeTitle);
    return await title.isDisplayed();
  }

  async isDashboardLoaded() {
    try {
      await this.waitForPageLoad();
      return true;
    } catch (error) {
      return false;
    }
  }
}

module.exports = DashboardPage;