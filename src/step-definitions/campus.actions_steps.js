const { When } = require('@wdio/cucumber-framework');
const { pages } = require('../po/pages');
const { getByName } = require('./utils/compare-item');

When(
  'I move mouse over {string} item in the header',
  async function (itemName) {
    this.styles =
      await pages('campus').headerCampus.hoverAndGetStyles(itemName);
  },
);

When(
  'I click {string} training skill link in footer',
  async function (itemName) {
    const { url } = getByName(itemName);
    await pages('campus').footerCampus.navigateToSkill(url);
  },
);
