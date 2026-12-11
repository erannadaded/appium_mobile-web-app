const { remote } = require('webdriverio');

const androidConfig = require('../config/android.config');
const iphoneConfig = require('../config/iphone.config');
const ipadConfig = require('../config/ipad.config');

async function createDriver(platform) {

    let config;

    switch (platform.toUpperCase()) {
        case 'ANDROID':
            config = androidConfig;
            break;

        case 'IPHONE':
            config = iphoneConfig;
            break;

        case 'IPAD':
            config = ipadConfig;
            break;

        default:
            throw new Error(`Unsupported platform: ${platform}`);
    }

    const driver = await remote({
        hostname: config.hostname,
        port: config.port,
        path: config.path,
        capabilities: config.capabilities
    });

    console.log(`${platform} Appium session created`);

    return driver;
}

module.exports = { createDriver };
