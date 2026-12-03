const TIMEOUTS = require('../../../constants/timeouts');

class HamburgerMenu {
  get menuBtn() {
    return $('#global_menu_toggle');
  }
  get iframeElement() {
    return $('iframe.GlobalMenuFrame');
  }
  async open() {
    await browser.waitUntil(
      async () => {
        if (
          !(await this.iframeElement.isExisting()) &&
          (await this.menuBtn.isClickable())
        ) {
          await this.menuBtn.click();
        }
        return await this.iframeElement.isExisting();
      },
      {
        timeout: TIMEOUTS.HUMBURGER_BTN_MS,
        interval: TIMEOUTS.POLLING_INTERVAL_MS,
        timeoutMsg: 'Hamburger menu iframe did not appear in Firefox',
      },
    );
  }
  async getMenuContainer(pageContext) {
    const menuIframe = await pageContext.frame(this.iframeElement);
    return menuIframe.$('#global-menu');
  }
}
module.exports = HamburgerMenu;
