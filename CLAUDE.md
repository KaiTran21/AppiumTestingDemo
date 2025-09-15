# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React Native mobile application with Appium-based end-to-end testing capabilities. The project supports both Android and iOS platforms and includes WebDriverIO test automation framework with Mocha.

## Essential Commands

### Development

```bash
# Start Metro bundler
npm start

# Run on Android
npm run android

# Run on iOS (requires CocoaPods setup first)
npm run ios

# Build Android APK
npm run build:android
```

### iOS Setup

```bash
# First time setup - install bundler
bundle install

# Install iOS dependencies (required after cloning or updating native deps)
bundle exec pod install
```

### Testing

```bash
# Run all Android tests
npm run test:android

# Run specific test suites
npm run test:android:login      # Login tests only
npm run test:android:dashboard  # Dashboard tests only
npm run test:android:e2e       # E2E tests only

# Start Appium server separately
npm run appium:start

# Setup test directories
npm run test:setup

# Run unit tests
npm test

# Lint code
npm run lint
```

## Architecture

### Test Framework Structure

The project uses WebDriverIO with Appium for mobile automation testing:

- **Test Configuration**: `wdio.conf.js` - Main WebDriverIO configuration
  - Android emulator configuration with UiAutomator2
  - iOS simulator configuration with XCUITest (commented out by default)
  - Appium service auto-management
  - Allure reporter for test results
  - Screenshot capture on test failure

- **Page Objects**: `tests/pageobjects/` - Page Object Model pattern
  - `LoginPage.js` - Login screen interactions
  - `DashboardPage.js` - Dashboard screen interactions

- **Test Specs**: `tests/specs/` - Test specifications
  - `login.spec.js` - Login functionality tests
  - `dashboard.spec.js` - Dashboard tests
  - `e2e.spec.js` - End-to-end user flows

### App Configuration

- **Android APK Location**: `./android/app/build/outputs/apk/debug/app-debug.apk`
- **iOS App Location**: `./ios/build/Build/Products/Debug-iphonesimulator/AppiumTestingDemo.app`
- **Bundle ID (iOS)**: Configured in `ios/AppiumTestingDemo/Info.plist`

### Test Execution Flow

1. WebDriverIO launches Appium service (or connects to existing server on port 4723)
2. Appium connects to Android emulator or iOS simulator
3. Tests execute using Page Object Model pattern
4. Screenshots saved to `./screenshots/` on test failure
5. Test results reported via spec reporter and Allure

## Key Dependencies

- **React Native**: 0.81.4
- **Appium**: 3.0.2 (server)
- **WebDriverIO**: 9.19.2 (test framework)
- **Appium Drivers**:
  - `appium-uiautomator2-driver`: Android automation
  - `appium-xcuitest-driver`: iOS automation
- **Node**: Requires version >=20