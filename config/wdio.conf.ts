export const config: WebdriverIO.Config = {

    runner: 'local',

    hostname: '127.0.0.1',
    port: 4723,
    path: '/',
    protocol: 'http',

    specs: ['../features/**/*.feature'],

    services: [],

    framework: 'cucumber',
    reporters: [
    'spec',
    ['allure', {
        outputDir: './reports/allure-results',
        disableWebdriverStepsReporting: false,
        disableWebdriverScreenshotsReporting: false
    }]
],
    cucumberOpts: {
        require: ['./step-definitions/**/*.ts'],
        timeout: 180000
    },

    capabilities: [{
        platformName: 'Android',
        'appium:automationName': 'UiAutomator2',
        'appium:deviceName': 'Android Emulator',
        'appium:udid': 'emulator-5554',

        'appium:appPackage': 'com.satyukt.sat2farmgreen',
        'appium:appActivity': 'com.satyukt.sat2farmgreen.LoginSignup.SplashScreen',

        'appium:appWaitActivity': '*',
        'appium:noReset': true,
        'appium:autoGrantPermissions': true
    }]
};