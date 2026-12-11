
const BasePage = require('./BasePage');

class HomePage extends BasePage {

    constructor(driver) {
        super(driver);

        this.acceptButton = "//button[@title='I Accept']";
    }

    async acceptCookies() {
        await this.clickElement(this.acceptButton);
    }
}

module.exports = HomePage;
