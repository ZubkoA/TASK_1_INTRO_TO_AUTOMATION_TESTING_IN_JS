const { expect, browser } = require('@wdio/globals');
const { pages } = require('../po/pages');
const { HEADER_ITEMS } = require('../data/campusPage.data');
const { FOOTER_URL, EXPECTED_FOOTER_HREFS } = require('../data/url');
const { verifyHoverColor } = require('../helpers/header.items.helper');

describe.only('CAMPUS page', () => {
  beforeEach(async () => {
    await pages('campus').open();
  });
  for (const item of HEADER_ITEMS) {
    it(`mouse move over header ${item}`, async () => {
      const styles = await pages('campus').headerCampus.hoverAndGetStyles(item);
      verifyHoverColor(styles);
    });
  }

  it('should have correct URLs for all Training skills in FOOTER', async () => {
    const actualHrefs = await pages('campus').footerCampus.getAllHrefs();
    expect([...actualHrefs].sort()).toEqual([...EXPECTED_FOOTER_HREFS].sort());
  });

  for (const { itemName, url, expectedTitle } of FOOTER_URL) {
    it(`should navigate to Training skill ${itemName} in FOOTER`, async () => {
      await pages('campus').footerCampus.navigateToSkill(url);
      await expect(browser).toHaveTitle(expectedTitle);
    });
  }
});
