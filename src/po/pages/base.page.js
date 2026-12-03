const TIMEOUTS = require('../../constants/timeouts');
const { SideBarComponent } = require('../components');

class BasePage {
  constructor(url) {
    this.url = url;
    this.context = null;
    this.sideBarMenu = new SideBarComponent();
  }

  async open() {
    this.context = await browser.url(this.url); // Використовуємо this.url!
    await this.waitForLoaderToDisappear();
    return this.context;
  }

  async waitForLoaderToDisappear() {
    await browser.waitUntil(
      async () => !(await $('div.loader').isDisplayed()),
      {
        timeout: TIMEOUTS.LOADER_DISAPPEAR_MS,
        interval: TIMEOUTS.POLLING_INTERVAL_MS,
        timeoutMsg: 'Page loader did not disappear in time',
      },
    );
  }
}

module.exports = BasePage;
