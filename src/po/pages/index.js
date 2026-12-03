const HomePage = require('./home.page');
/**
 *
 * @param {'home'} name
 * @returns {HomePage}
 */

function pages(name) {
  const items = {
    home: new HomePage(),
  };
  return items[name];
}

module.exports = { HomePage, pages };
