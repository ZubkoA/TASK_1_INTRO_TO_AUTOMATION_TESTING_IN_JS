const { expect, browser } = require('@wdio/globals');

async function verifyNewTabTitle(expectedTitle, itemName) {
  await browser.waitUntil(
    async () => (await browser.getWindowHandles()).length === 2,
    { timeoutMsg: `Expected a new tab to open after clicking ${itemName}` },
  );

  const handles = await browser.getWindowHandles();
  await browser.switchToWindow(handles[1]);
  await expect(browser).toHaveTitle(expectedTitle);

  await browser.closeWindow();
  await browser.switchToWindow(handles[0]);
}

module.exports = verifyNewTabTitle;
