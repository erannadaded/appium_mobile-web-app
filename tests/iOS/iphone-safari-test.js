const { createDriver } = require('../../drivers/DriverFactory');

async function main() {

    let driver;

    try {

        // 1. Initialize iPhone Appium session
        driver = await createDriver('IPHONE');

        console.log('iPhone Appium session created successfully');

        // 2. Open website
        await driver.url('https://www.fhlbny.com');

        console.log('Website opened:', await driver.getUrl());

        console.log('Page title:', await driver.getTitle());

        // 3. Locate search button
        const searchButton = await driver.$(
            'button.mobile-search-button'
        );

        // 4. Wait until clickable
        await searchButton.waitForClickable({
            timeout: 20000
        });

        // 5. Click search button
        await searchButton.click();

        console.log('Search button clicked successfully');

        // 6. Display current URL
        console.log('Current URL:', await driver.getUrl());

        // 7. Wait to observe result
        await driver.pause(10000);

    } catch (error) {

        console.error('iPhone test execution failed:', error);
        throw error;

    } finally {

        // 8. Close Appium session
        if (driver) {
            await driver.deleteSession();
            console.log('iPhone Appium session closed');
        }
    }
}

main().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
