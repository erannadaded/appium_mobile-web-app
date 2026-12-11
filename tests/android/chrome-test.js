const { createDriver } = require('../../drivers/DriverFactory');
const HomePage = require('../../pages/HomePage');

async function main() {

    let driver;

    try {

        // Initialize Android driver
        driver = await createDriver('ANDROID');

        // Create page object
        const homePage = new HomePage(driver);

        // Open website
        await homePage.openUrl('https://www.fhlbny.com');

        console.log('Title:', await homePage.getPageTitle());

        // Accept cookies
        await homePage.acceptCookies();

        console.log('Current URL:', await homePage.getCurrentUrl());

        console.log('Page title:', await homePage.getPageTitle());

    } catch (error) {

        console.error('Test failed:', error);
        throw error;

    } finally {

        if (driver) {
            await driver.deleteSession();
            console.log('Appium session closed');
        }
    }
}

main().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
