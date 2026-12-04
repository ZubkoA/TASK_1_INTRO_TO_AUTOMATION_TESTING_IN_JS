const { expect, browser } = require('@wdio/globals');
async function verifyHoverColor({
  borderBefore,
  bgBefore,
  borderAfter,
  bgAfter,
}) {
  expect(borderAfter.parsed.hex).not.toEqual(borderBefore.parsed.hex);
  expect(bgAfter.parsed.hex).toEqual('#ffffff');
  expect(bgBefore.value).toEqual('rgba(0,0,0,0)');
}

module.exports = { verifyHoverColor };
