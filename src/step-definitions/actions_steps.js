const { Given, When } = require('@wdio/cucumber-framework');
const { pages } = require('../po/pages/index');

Given('I open {string} page', function (pageName) {
  return pages(pageName.toLowerCase()).open();
});

When(
  'I click {string} button from the app header menu',
  async function (buttonName) {
    if (buttonName === 'Global menu') {
      await pages('home').burgerMenu.open();
    } else {
      throw new Error(`Unknown header button: ${buttonName}`);
    }
  },
);

When('I click {string} item in the sidebar menu', async function (itemName) {
  await pages('home').sideBarMenu.item(itemName).click();
});

When(
  'I click {string} item in the learning section in footer',
  async function (itemName) {
    await pages('home').learnSection.openItem(itemName);
  },
);
