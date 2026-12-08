const { browser } = require('@wdio/globals');
const { Then } = require('@wdio/cucumber-framework');
const compareText = require('./utils/compare-text');
const { pages } = require('../po/pages');
const TIMEOUTS = require('../constants/timeouts');
const {
  SIDEBAR,
  LEARNING_SECTION_NAVIGATION_ITEMS,
} = require('../data/homePage.data');
const verifyNewTabTitle = require('../helpers/browser.helper');

Then(
  'Page title should {string} {string}',
  async function (shouldBeParameter, titleText) {
    const pageTitle = await browser.getTitle();
    return compareText(pageTitle, titleText, shouldBeParameter);
  },
);

Then('Burger menu should be displayed', async function () {
  const globalMenu = await pages('home').burgerMenu.getMenuContainer(
    pages('home').context,
  );
  await expect(globalMenu).toBeDisplayed({ wait: TIMEOUTS.HUMBURGER_BTN_MS });
});

Then(
  'Page title should match expected sidebar title for {string}',
  async function (itemName) {
    const itemData = SIDEBAR.SAME_ITEMS.find((el) => el.itemName === itemName);
    await expect(browser).toHaveTitle(itemData.expectedTitle);
  },
);

Then(
  'New tab title should match expected sidebar title for {string}',
  async function (itemName) {
    const itemData = SIDEBAR.NEW_ITEMS.find((el) => el.itemName === itemName);
    await verifyNewTabTitle(itemData.expectedTitle, itemName);
  },
);

Then(
  'New tab title should match expected title for {string}',
  async function (itemName) {
    const itemData = LEARNING_SECTION_NAVIGATION_ITEMS.find(
      (el) => el.itemName === itemName,
    );
    await verifyNewTabTitle(itemData.expectedTitle, itemName);
  },
);
