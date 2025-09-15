const config = {
  // Runner Configuration
  runner: 'local',
  port: 4723,

  // Test Specifications
  specs: ['./tests/specs/**/*.spec.js'],

  // Exclude patterns
  exclude: [],

  // Capabilities for local Appium testing
  capabilities: [
    {
      // Android Configuration
      platformName: 'Android',
      'appium:deviceName': 'Android Emulator',
      'appium:platformVersion': '11.0',
      'appium:app': './android/app/build/outputs/apk/debug/app-debug.apk',
      'appium:automationName': 'UiAutomator2',
      'appium:newCommandTimeout': 240,
      'appium:connectHardwareKeyboard': true,
    },
    // Uncomment for iOS testing
    // {
    //   platformName: 'iOS',
    //   'appium:deviceName': 'iPhone 14',
    //   'appium:platformVersion': '16.0',
    //   'appium:app': './ios/build/Build/Products/Debug-iphonesimulator/AppiumTestingDemo.app',
    //   'appium:automationName': 'XCUITest',
    //   'appium:newCommandTimeout': 240
    // }
  ],

  // Test runner services
  services: [
    [
      'appium',
      {
        command: 'appium',
        args: {
          relaxedSecurity: true,
          address: 'localhost',
          port: 4723,
        },
      },
    ],
  ],

  // Framework configuration
  framework: 'mocha',
  mochaOpts: {
    ui: 'bdd',
    timeout: 60000,
  },

  // Reporters
  reporters: [
    'spec',
    [
      'allure',
      {
        outputDir: 'allure-results',
        disableWebdriverStepsReporting: true,
        disableWebdriverScreenshotsReporting: false,
      },
    ],
  ],

  // Test settings
  logLevel: 'info',
  bail: 0,
  baseUrl: 'http://localhost',
  waitforTimeout: 10000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,

  // Hooks
  before: function (capabilities, specs) {
    console.log('Starting test session...');
  },

  after: function (result, capabilities, specs) {
    console.log('Test session completed.');
  },

  beforeTest: function (test, context) {
    console.log(`Starting test: ${test.title}`);
  },

  afterTest: function (
    test,
    context,
    { error, result, duration, passed, retries },
  ) {
    if (error) {
      // Take screenshot on test failure
      browser.saveScreenshot(
        `./screenshots/${test.title.replace(/\s+/g, '_')}_${Date.now()}.png`,
      );
    }
  },
};

exports.config = config;
