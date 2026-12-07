const { expect, browser } = require('@wdio/globals');
const { pages } = require('../po/pages');
const verifyNewTabTitle = require('../helpers/browser.helper');
const data = require('../data/homePage.data');
const TIMEOUTS = require('../constants/timeouts');

describe('HOME page', () => {
  beforeEach(async () => {
    await pages('home').open();
  });
  it('should open epam web', async () => {
    await expect(browser).toHaveTitle(data.EXPECTED_TITLE);
  });

  it('should open burger menu', async () => {
    await pages('home').burgerMenu.open();
    const globalMenu = await pages('home').burgerMenu.getMenuContainer(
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
      await verifyNewTabTitle(expectedTitle, itemName);
    });
  }

  for (const {
    itemName,
    expectedTitle,
  } of data.LEARNING_SECTION_NAVIGATION_ITEMS) {
    it(`should navigate to ${itemName} page`, async () => {
      await pages('home').learnSection.openItem(itemName);
      await verifyNewTabTitle(expectedTitle, itemName);
    });
  }
});
