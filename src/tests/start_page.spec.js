const { expect, browser } = require('@wdio/globals');
const { pages } = require('../po/pages');
const data = require('../data/homePage.data');
const TIMEOUTS = require('../constants/timeouts');

describe('HOME page', () => {
  beforeEach(async () => {
    await pages('home').open();
  });
  it('should open epam web', async () => {
    await expect(browser).toHaveTitle(data.EXPECTED_TITLE);
  });

  it('should open hamburger menu', async () => {
    await pages('home').hamburgerMenu.open();
    const globalMenu = await pages('home').hamburgerMenu.getMenuContainer(
      pages('home').context,
    );
    await expect(globalMenu).toBeDisplayed({
      wait: TIMEOUTS.HUMBURGER_BTN_MS,
    });
  });
  for (const { itemName, expectedTitle } of data.SIDEBAR.SAME_ITEMS) {
    it(`should navigate to ${itemName} `, async () => {
      await pages('home').sideBarMenu.item(itemName).click();
      await expect(browser).toHaveTitle(expectedTitle);
    });
  }

  for (const { itemName, expectedTitle } of data.SIDEBAR.NEW_ITEMS) {
    it(`should navigate to ${itemName} `, async () => {
      await pages('home').sideBarMenu.item(itemName).click();

      await browser.waitUntil(
        async () => (await browser.getWindowHandles()).length === 2,
        { timeoutMsg: 'Expected a new tab to open after clicking Campus' },
      );

      const handles = await browser.getWindowHandles();
      await browser.switchToWindow(handles[1]);
      await expect(browser).toHaveTitle(expectedTitle);

      await browser.closeWindow();
      await browser.switchToWindow(handles[0]);
    });
  }

  for (const {
    itemName,
    expectedTitle,
  } of data.LEARNING_SECTION_NAVIGATION_ITEMS) {
    it(`should navigate to ${itemName} page`, async () => {
      await pages('home').learnSection.openItem(itemName);

      await browser.waitUntil(
        async () => (await browser.getWindowHandles()).length === 2,
        { timeoutMsg: 'Expected a new tab to open after clicking Campus' },
      );

      const handles = await browser.getWindowHandles();
      await browser.switchToWindow(handles[1]);
      await expect(browser).toHaveTitle(expectedTitle);

      await browser.closeWindow();
      await browser.switchToWindow(handles[0]);
    });
  }
});
