import 'dotenv/config';
import { Given, When, Then } from '@wdio/cucumber-framework';
import { expect, driver } from '@wdio/globals';
import LoginButtonClick from '../pages/LoginButtonClick';

// Launch Sat2Farm Green application
Given('the Sat2Farm Green application is launched', async () => {
    await driver.activateApp('com.satyukt.sat2farmgreen');
    await driver.pause(3000);

    const pkg = await driver.getCurrentPackage();

    console.log('Current Package:', pkg);

    expect(pkg).toBe('com.satyukt.sat2farmgreen');
});

// Click Login button
When('the user clicks the Login button', async () => {
    await LoginButtonClick.clickLoginButton();
});

// Verify Consumer screen
Then('the Consumer screen should be displayed', async () => {
    const isConsumerScreenDisplayed =
        await LoginButtonClick.verifyConsumerScreen();

    expect(isConsumerScreenDisplayed).toBe(true);
});

// Click Consumer button
When('the user clicks the Consumer button', async () => {
    await LoginButtonClick.clickConsumerButton();
});

// Click country icon
// When('the user clicks on country icon', async () => {
//     await LoginButtonClick.clickCountryIcon();
// });

// Select Guyana
When('the user selects country Guyana', async () => {
    await LoginButtonClick.selectGuyanaCountry();
});

// Enter mobile number from environment variable
When('the user enters mobile number', async () => {
    const number = process.env.TEST_MOBILE;

    if (!number) {
        throw new Error('TEST_MOBILE is not configured');
    }

    await LoginButtonClick.enterMobileNumber(number);
});

// Enter password from environment variable
When('the user enters password', async () => {
    const password = process.env.TEST_PASSWORD;

    if (!password) {
        throw new Error('TEST_PASSWORD is not configured');
    }

    await LoginButtonClick.enterPassword(password);
});

// Click Sign In button
When('the user clicks the Sign In button', async () => {
    await LoginButtonClick.clickSignInButton();
});

// Allow Android permission
When('the user allows the Android permission', async () => {
    await LoginButtonClick.clickPermissionAllowButton();
});

// Verify Home page
Then('the Sat2Farm Green Home Page should be displayed', async () => {
    const isHomePageDisplayed =
        await LoginButtonClick.verifyHomePage();

    expect(isHomePageDisplayed).toBe(true);
});
