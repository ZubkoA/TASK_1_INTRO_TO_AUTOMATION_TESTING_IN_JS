const HomePage = require('./home.page');
/**
 *
 * @param {'home'} name
 * @returns {HomePage}
 */
const items = {
  home: new HomePage(),
};

function pages(name) {
  return items[name];
}

module.exports = { HomePage, pages };
