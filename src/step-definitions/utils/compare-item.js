const { FOOTER_URL } = require('../../data/url');

function getByName(itemName) {
  const findItem = FOOTER_URL.find((item) => item.itemName === itemName);
  if (!findItem) {
    throw new Error(`Footer skill "${itemName}" not found in FOOTER_URL`);
  }
  return findItem;
}

module.exports = { getByName };
