
const { remote } = require('webdriverio');

async function main() {

    let driver;

    try {

        // 1. Initialize Appium session
        driver = await remote({
            hostname: '127.0.0.1',
            port: 4723,
            path: '/',
            capabilities: {
                platformName: 'iOS',
                'appium:automationName': 'XCUITest',

                // Replace with your iPad UDID
                'appium:udid': '00008103-000239D01487001E',

                'appium:deviceName': 'iPad',
                'appium:newCommandTimeout': 120,

                browserName: 'Safari'
            }
        });

        console.log('Appium session created successfully');

        // 2. Open website
        await driver.url('https://www.fhlbny.com');

        console.log('Website opened:', await driver.getUrl());

        // 3. Switch to Safari WebView
        await switchToWebView(driver);

        // 4. Locate search button
        const searchButton = await driver.$(
            'button.mobile-search-button'
        );

        // 5. Wait until clickable
        await searchButton.waitForClickable({
            timeout: 20000
        });

        // 6. Click search button
        await searchButton.click();

        console.log('Search button clicked');

        // 7. Wait to observe result
        await driver.pause(10000);

        console.log('Current URL:', await driver.getUrl());


    } catch (error) {

        console.error('Test execution failed:', error);

    } finally {

        // 8. Close Appium session
        if (driver) {
            await driver.deleteSession();
            console.log('Appium session closed');
        }
    }
}


// Function to switch to Safari WebView
async function switchToWebView(driver) {

    console.log('Searching for Safari WebView context...');

    for (let i = 0; i < 10; i++) {

        const contexts = await driver.getContexts();

        console.log(`Attempt ${i + 1}:`, contexts);

        const webview = contexts.find(context =>
            context.startsWith('WEBVIEW')
        );

        if (webview) {

            await driver.switchContext(webview);

            console.log('Successfully switched to:', webview);

            return webview;
        }

        await driver.pause(2000);
    }

    throw new Error('Safari WEBVIEW context not found');
}


// Execute test
main();
