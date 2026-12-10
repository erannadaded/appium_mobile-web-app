
const { remote } = require('webdriverio');

async function main() {
  const driver = await remote({
    hostname: '127.0.0.1',
    port: 4723,
    path: '/',
    capabilities: {
      platformName: 'Android',
      'appium:automationName': 'UiAutomator2',
      'appium:deviceName': 'Samsung Galaxy S25',
      'appium:udid': 'RZGLA0L7HYZ',
      'appium:platformVersion': '17',
      'appium:newCommandTimeout': 120,
      browserName: 'Chrome'
    }
  });

  try {
    await driver.url('https://www.fhlbny.com');

    console.log('Title:', await driver.getTitle());

    // Locate Google search box using XPath
    const acceptBtn = await driver.$(
     "//button[@title='I Accept']"
    );
    await acceptBtn.waitForDisplayed({ timeout: 10000 });

    await acceptBtn.click();

    console.log('Current URL:', await driver.getUrl());
    console.log('Page title:', await driver.getTitle());

  } finally {
    await driver.deleteSession();
  }
}

main().catch(console.error);
