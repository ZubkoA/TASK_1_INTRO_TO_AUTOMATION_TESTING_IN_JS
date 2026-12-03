const CampusPage = require('./campus.page');
const HomePage = require('./home.page');
/**
 *
 * @param {'home' | 'campus'} name
 * @returns {HomePage, CampusPage}
 */
const items = {
  home: new HomePage(),
  campus: new CampusPage(),
};

function pages(name) {
  return items[name];
}

module.exports = { HomePage, pages };
