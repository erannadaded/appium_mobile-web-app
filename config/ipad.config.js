module.exports = {
    hostname: process.env.IOS_HOST || '172.16.30.73',
    port: 4723,
    path: '/',
    capabilities: {
        platformName: 'iOS',
        'appium:automationName': 'XCUITest',
        'appium:deviceName': 'YOUR_IPAD_NAME',
        'appium:udid': '00008103-000239D01487001E',
        'appium:newCommandTimeout': 120,
        browserName: 'Safari'
    }
};