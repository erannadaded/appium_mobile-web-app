
class BasePage {

    constructor(driver) {
        this.driver = driver;
    }

    // Open website
    async openUrl(url) {
        await this.driver.url(url);
    }

    // Get page title
    async getPageTitle() {
        return await this.driver.getTitle();
    }

    // Get current URL
    async getCurrentUrl() {
        return await this.driver.getUrl();
    }

    // Find element
    async findElement(locator) {
        return await this.driver.$(locator);
    }

    // Wait until element is displayed
    async waitForDisplayed(locator, timeout = 10000) {
        const element = await this.findElement(locator);

        await element.waitForDisplayed({
            timeout: timeout
        });

        return element;
    }

    // Click element
    async clickElement(locator) {
        const element = await this.waitForDisplayed(locator);
        await element.click();
    }

    // Enter text
    async enterText(locator, text) {
        const element = await this.waitForDisplayed(locator);
        await element.setValue(text);
    }

    // Get element text
    async getElementText(locator) {
        const element = await this.waitForDisplayed(locator);
        return await element.getText();
    }

    // Check element displayed
    async isElementDisplayed(locator) {
        const element = await this.findElement(locator);
        return await element.isDisplayed();
    }

    // Browser back
    async navigateBack() {
        await this.driver.back();
    }

    // Browser forward
    async navigateForward() {
        await this.driver.forward();
    }

    // Refresh browser
    async refreshPage() {
        await this.driver.refresh();
    }
}

module.exports = BasePage;
