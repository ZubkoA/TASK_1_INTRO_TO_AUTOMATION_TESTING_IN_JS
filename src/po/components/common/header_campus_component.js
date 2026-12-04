const TIMEOUTS = require('../../../constants/timeouts');

class HeaderCampus {
  get mainLogo() {
    return $('div.main-logo');
  }

  item(param) {
    const selectors = {
      programs: '[data-name="Trainings"]',
      careerJourney: '[data-name="CareerJourney"]',
      events: '[data-name="Events"]',
      skills: '[data-name="Skills"]',
      blog: '[data-name="Blog"]',
      aboutUs: '[data-name="About"]',
    };
    return $(selectors[param]);
  }

  async displayItem(param) {
    const link = await this.item(param);
    await link.waitForDisplayed({ timeout: TIMEOUTS.WAIT_DISPLAY_MS });
    return link;
  }

  async hoverAndGetStyles(param) {
    const link = await this.displayItem(param);

    const borderBefore = await link.getCSSProperty('border-bottom-color');
    const bgBefore = await link.getCSSProperty('background-color');

    await link.moveTo();
    await browser.waitUntil(
      async () => {
        const bg = await link.getCSSProperty('background-color');
        return bg.parsed.hex === '#ffffff';
      },
      {
        timeout: TIMEOUTS.HOVER_MS,
        interval: TIMEOUTS.POLLING_INTERVAL_MS,
        timeoutMsg: `Background for "${param}" did not become white (#ffffff) after moveTo`,
      },
    );

    const borderAfter = await link.getCSSProperty('border-bottom-color');
    const bgAfter = await link.getCSSProperty('background-color');

    return {
      borderBefore,
      bgBefore,
      borderAfter,
      bgAfter,
    };
  }

  get signIn() {
    return $('div[data-name="SignIn"]');
  }
}

module.exports = HeaderCampus;
