module.exports = {
    hostname: process.env.ANDROID_HOST || '172.16.30.73',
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
};
