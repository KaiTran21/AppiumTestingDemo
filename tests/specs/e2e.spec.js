const LoginPage = require('../pageobjects/LoginPage');
const DashboardPage = require('../pageobjects/DashboardPage');

describe('End-to-End User Journey', () => {
  let loginPage;
  let dashboardPage;

  beforeEach(async () => {
    loginPage = new LoginPage();
    dashboardPage = new DashboardPage();
  });

  it('should complete full user journey: login -> dashboard -> logout', async () => {
    // Step 1: Verify login screen
    await loginPage.waitForPageLoad();
    expect(await loginPage.isLoginTitleVisible()).toBe(true);

    // Step 2: Perform login
    await loginPage.performLogin('john.doe@example.com', 'securepassword');
    await browser.pause(2000);

    // Step 3: Verify dashboard
    expect(await dashboardPage.isDashboardLoaded()).toBe(true);
    const welcomeMessage = await dashboardPage.getWelcomeMessage();
    expect(welcomeMessage).toContain('Welcome, john.doe!');

    // Step 4: Test dashboard functionality
    await dashboardPage.tapProfileButton();
    await browser.pause(500);
    await browser.acceptAlert();

    await dashboardPage.tapSettingsButton();
    await browser.pause(500);
    await browser.acceptAlert();

    // Step 5: Logout
    await dashboardPage.tapLogoutButton();
    await browser.pause(1000);

    // Step 6: Verify back to login
    expect(await loginPage.isLoginTitleVisible()).toBe(true);
  });

  it('should handle network simulation and error states', async () => {
    // This test would include network condition simulation
    // and error handling verification
    await loginPage.waitForPageLoad();

    // Simulate slow network by adding delays
    await loginPage.enterEmail('slowuser@example.com');
    await browser.pause(500);

    await loginPage.enterPassword('slowpassword');
    await browser.pause(500);

    await loginPage.tapLoginButton();

    // Wait for loading state and eventual success
    await browser.pause(3000);

    expect(await dashboardPage.isDashboardLoaded()).toBe(true);
  });
});

// ================================
// 6. UTILITY HELPERS
// ================================

// tests/helpers/AppiumHelper.js - Utility functions
class AppiumHelper {
  static async takeScreenshot(filename) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const screenshotPath = `./screenshots/${filename}_${timestamp}.png`;
    await browser.saveScreenshot(screenshotPath);
    console.log(`Screenshot saved: ${screenshotPath}`);
    return screenshotPath;
  }

  static async waitForElement(selector, timeout = 10000) {
    await browser.waitUntil(
      async () => {
        const element = await $(selector);
        return await element.isDisplayed();
      },
      {
        timeout: timeout,
        timeoutMsg: `Element ${selector} not found within ${timeout}ms`,
      },
    );
  }

  static async scrollToElement(selector) {
    const element = await $(selector);
    await element.scrollIntoView();
  }

  static async getDeviceInfo() {
    const capabilities = await browser.getCapabilities();
    return {
      platform: capabilities.platformName,
      version: capabilities.platformVersion,
      device: capabilities.deviceName,
    };
  }

  static async handleAlert(action = 'accept') {
    try {
      await browser.pause(500);
      const alertText = await browser.getAlertText();
      console.log(`Alert detected: ${alertText}`);

      if (action === 'accept') {
        await browser.acceptAlert();
      } else if (action === 'dismiss') {
        await browser.dismissAlert();
      }

      return alertText;
    } catch (error) {
      console.log('No alert present or alert handling failed');
      return null;
    }
  }

  static async performSwipe(direction = 'up', duration = 1000) {
    const { width, height } = await browser.getWindowSize();

    let startX, startY, endX, endY;

    switch (direction) {
      case 'up':
        startX = width / 2;
        startY = height * 0.8;
        endX = width / 2;
        endY = height * 0.2;
        break;
      case 'down':
        startX = width / 2;
        startY = height * 0.2;
        endX = width / 2;
        endY = height * 0.8;
        break;
      case 'left':
        startX = width * 0.8;
        startY = height / 2;
        endX = width * 0.2;
        endY = height / 2;
        break;
      case 'right':
        startX = width * 0.2;
        startY = height / 2;
        endX = width * 0.8;
        endY = height / 2;
        break;
    }

    await browser.performActions([
      {
        type: 'pointer',
        id: 'finger1',
        parameters: { pointerType: 'touch' },
        actions: [
          { type: 'pointerMove', duration: 0, x: startX, y: startY },
          { type: 'pointerDown', button: 0 },
          { type: 'pointerMove', duration: duration, x: endX, y: endY },
          { type: 'pointerUp', button: 0 },
        ],
      },
    ]);
  }
}
