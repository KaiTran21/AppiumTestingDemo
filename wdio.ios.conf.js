const config = {
  // Runner Configuration
  runner: 'local',
  port: 4723,

  // Test Specifications
  specs: ['./tests/specs/**/*.spec.js'],

  // Exclude patterns
  exclude: [],

  // iOS Capabilities
  capabilities: [
    {
      // iOS Configuration
      platformName: 'iOS',
      'appium:deviceName': 'iPhone 16 Pro Max',
      'appium:platformVersion': '18.3',
      'appium:bundleId': 'org.reactjs.native.example.AppiumTestingDemo',
      'appium:automationName': 'XCUITest',
      'appium:newCommandTimeout': 240,
      'appium:noReset': true,
      'appium:fullReset': false,
      'appium:showXcodeLog': false,
      'appium:showIOSLog': false,
      // Additional iOS settings
      'appium:simulatorStartupTimeout': 120000,
      'appium:wdaLaunchTimeout': 60000,
      'appium:wdaConnectionTimeout': 60000,
      'appium:useNewWDA': false,
      'appium:resetOnSessionStartOnly': false,
    },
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
          // iOS specific args
          sessionOverride: true,
          debugLogSpacing: true,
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
  waitforTimeout: 20000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,

  // Hooks
  before: function (capabilities, specs) {
    console.log('Starting iOS test session...');
  },

  after: function (result, capabilities, specs) {
    console.log('iOS test session completed.');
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
        `./screenshots/iOS_${test.title.replace(/\s+/g, '_')}_${Date.now()}.png`,
      );
    }
  },
};

exports.config = config;