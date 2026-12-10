import { $ } from '@wdio/globals';
import logger from '../utils/Logger';
class LoginButtonClick {


    // ================= LOGIN SCREEN =================

    get loginButton() {
        return $('id=com.satyukt.sat2farmgreen:id/cardLogin');
    }

    async clickLoginButton() {
        await this.loginButton.waitForDisplayed({ timeout: 10000 });
        await this.loginButton.click();
        logger.info('PASS: Login button clicked successfully');
        

    }

    // ================= CONSUMER SCREEN =================

    get consumerButton() {
        return $('id=com.satyukt.sat2farmgreen:id/rlClickConsumer');
    }

    async verifyConsumerScreen() {
        await this.consumerButton.waitForDisplayed({ timeout: 10000 });
        return await this.consumerButton.isDisplayed();
    }


async clickConsumerButton() {

    try {

        logger.info('Waiting for Consumer button');

        await this.consumerButton.waitForDisplayed({
            timeout: 10000
        });

        await this.consumerButton.waitForEnabled({
            timeout: 10000
        });

        await this.consumerButton.click();

        logger.info('PASS: Consumer button clicked successfully');

    } catch (error) {

        logger.error(`FAIL: Consumer button click failed - ${error}`);

        throw error;
    }
}

  
    // ================= COUNTRY SELECTION =================

   

// get countrySearchBox() {
//     return $('id=com.satyukt.sat2farmgreen:id/editText_search');
// }

get guyanaCountry() {
    return $('//android.widget.TextView[@text="Guyana (GY)"]/..');
}

async selectGuyanaCountry() {
    await this.guyanaCountry.waitForDisplayed({ timeout: 10000 });
    await this.guyanaCountry.click();

    await browser.pause(2000);
   logger.info('PASS: Guyana selected successfully');

}

    
    // ================= MOBILE NUMBER =================

    get mobileNumberField() {
        return $('id=com.satyukt.sat2farmgreen:id/user_id_text');
    }

    async enterMobileNumber(number: string) {
        await this.mobileNumberField.waitForDisplayed({ timeout: 10000 });
        await this.mobileNumberField.setValue(number);
            logger.info('PASS: Mobile number entered');

    }

    // ================= PASSWORD =================

    get passwordField() {
        return $('id=com.satyukt.sat2farmgreen:id/password_text');
    }

    async enterPassword(password: string) {
        await this.passwordField.waitForDisplayed({ timeout: 20000 });
        await this.passwordField.setValue(password);
            logger.info('PASS: Password entered');

    }

    // ================= SIGN IN =================

    get signInButton() {
        return $('id=com.satyukt.sat2farmgreen:id/sign_in_btn');
    }

    async clickSignInButton() {
        await this.signInButton.waitForDisplayed({ timeout: 20000 });
        await this.signInButton.waitForEnabled({ timeout: 20000 });
        await this.signInButton.click();
    }

    // ================= ANDROID AUTOFILL =================

    get autofillContinueButton() {
        return $('id=android:id/autofill_save_yes');
    }

    async clickAutofillContinueButton() {
        const button = this.autofillContinueButton;

        if (await button.isDisplayed()) {
            await button.click();
            console.log('Android Autofill Continue clicked');
        }
    }

    // ================= ANDROID PERMISSION =================

    get allowNotificationButton() {
    return $('id=com.android.permissioncontroller:id/permission_allow_button');
}
// get allowButton() {
//     return $('id=com.android.permissioncontroller:id/permission_allow_button');
// }
   async clickPermissionAllowButton() {

    await this.allowNotificationButton.waitForDisplayed({
        timeout: 15000
    });

    console.log("Allow button found:",
        await this.allowNotificationButton.isDisplayed());

    console.log("Allow button enabled:",
        await this.allowNotificationButton.isEnabled());

    await this.allowNotificationButton.click();

    await browser.pause(2000);

    console.log("Permission popup handled");
    }

    // ================= WHAT'S NEW POPUP =================

    get whatsNewCloseButton() {
        return $('id=com.satyukt.sat2farmgreen:id/okbtn');
    }

    async closeWhatsNewPopup() {
        const button = this.whatsNewCloseButton;

        if (await button.isDisplayed()) {
            await button.click();
            console.log("What's New popup closed");
        }
    }

    // ================= HOME SCREEN =================

    get homeTitle() {
        return $('android=new UiSelector().text("Home")');
    }

    async verifyHomePage() {
        await this.homeTitle.waitForDisplayed({ timeout: 20000 });

        const isDisplayed = await this.homeTitle.isDisplayed();

        if (isDisplayed) {
            console.log('Login Successful - Home screen displayed');
        }

    logger.info('PASS: Home screen displayed');
        return isDisplayed;
    }
    
}
export default new LoginButtonClick();
