
const { remote } = require('webdriverio');
const fs = require('fs');
const path = require('path');

async function main() {

    let driver;

    try {

        // Create screenshot directory
        const screenshotDir = path.join(__dirname, 'screenshots');

        if (!fs.existsSync(screenshotDir)) {
            fs.mkdirSync(screenshotDir, { recursive: true });
        }

        // 1. Initialize Appium session
        driver = await remote({
            hostname: '127.0.0.1',
            port: 4723,
            path: '/',
            capabilities: {
                platformName: 'iOS',
                'appium:automationName': 'XCUITest',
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

        // Screenshot 1: Website homepage
        await driver.saveScreenshot(
            path.join(screenshotDir, '01-homepage.png')
        );

        // 3. Switch to Safari WebView
        await switchToWebView(driver);
	
	// Check and click Opt-In button if it exists
const optInBtn = await driver.$("//button[@id='elqOptInButton']");

if (await optInBtn.isExisting() && await optInBtn.isDisplayed()) {

    console.log('Opt-In button found');

    await optInBtn.waitForClickable({
        timeout: 10000
    });

    await optInBtn.click();

    console.log('Opt-In button clicked');

} else {

    console.log('Opt-In button not found or not visible. Continuing...');
}

        // 4. Locate search button
        const searchButton = await driver.$(
            'button.search-icon-button'
        );


        // 5. Wait until clickable
        await searchButton.waitForClickable({
            timeout: 20000
        });

        // 6. Click search button
        await searchButton.click();

        console.log('Search button clicked');

        
  
const inputSearch = await driver.$(
            'button.search-input'
        );
await inputSearch.setValue('Members');
await inputSearch.keys('Enter');

// Wait for search interface
        await driver.pause(3000);

        // Screenshot 3: After clicking search
        await driver.saveScreenshot(
            path.join(screenshotDir, '03-after-search.png')
        );

        console.log('Current URL:', await driver.getUrl());

    } catch (error) {

        console.error('Test execution failed:', error);

        // Capture screenshot on failure
        if (driver) {
            try {
                await driver.saveScreenshot(
                    path.join(__dirname, 'error-screenshot.png')
                );
                console.log('Error screenshot saved');
            } catch (screenshotError) {
                console.error('Screenshot failed:', screenshotError);
            }
        }

    } finally {

        // Close Appium session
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
