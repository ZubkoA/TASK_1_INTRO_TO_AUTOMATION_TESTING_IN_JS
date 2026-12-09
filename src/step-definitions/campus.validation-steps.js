const { browser } = require('@wdio/globals');
const { Then } = require('@wdio/cucumber-framework');
const compareText = require('./utils/compare-text');
const { verifyHoverColor } = require('../helpers/header.items.helper');
const { EXPECTED_FOOTER_HREFS } = require('../data/url');
const { getByName } = require('./utils/compare-item');
const { pages } = require('../po/pages');

Then(
  'Page title should {string} {string}',
  async function (shouldBeParameter, titleText) {
    const pageTitle = await browser.getTitle();
    return compareText(pageTitle, titleText, shouldBeParameter);
  },
);
Then('Background color of header item should change', async function () {
  verifyHoverColor(this.styles);
});

Then(
  'All training skills in footer should have expected URLs',
  async function () {
    const actualHrefs = await pages('campus').footerCampus.getAllHrefs();
    expect([...actualHrefs].sort()).toEqual([...EXPECTED_FOOTER_HREFS].sort());
  },
);

Then(
  'Page title should match expected title for {string} training skill',
  async function (itemName) {
    const { expectedTitle } = getByName(itemName);
    await expect(browser).toHaveTitle(expectedTitle);
  },
);
