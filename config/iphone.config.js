module.exports = {
    hostname: process.env.IOS_HOST || '172.16.30.73',
    port: 4723,
    path: '/',
    capabilities: {
        platformName: 'iOS',
        'appium:automationName': 'XCUITest',
        'appium:deviceName': 'iPhone',
        'appium:udid': '00008150-001A1DE93EDBC01C',
        'appium:newCommandTimeout': 120,
        browserName: 'Safari'
    }
};
