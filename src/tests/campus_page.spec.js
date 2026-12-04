const { expect, browser } = require('@wdio/globals');
const { pages } = require('../po/pages');
const { HEADER_ITEMS } = require('../data/campusPage.data');
const { FOOTER_URL } = require('../data/url');
const { verifyHoverColor } = require('../helpers/header.items.helper');

describe('CAMPUS page', () => {
  beforeEach(async () => {
    await pages('campus').open();
  });
  it('mouse move over header items', async () => {
    for (const item of HEADER_ITEMS) {
      const styles = await pages('campus').headerCampus.hoverAndGetStyles(item);
      verifyHoverColor(styles);
    }
  });

  for (const { itemName, url, expectedTitle } of FOOTER_URL) {
    it(`should navigate to Training skill ${itemName} in FOOTER`, async () => {
      await pages('campus').footerCampus.navigateToSkill(url);
      await expect(browser).toHaveTitle(expectedTitle);
    });
  }
});
