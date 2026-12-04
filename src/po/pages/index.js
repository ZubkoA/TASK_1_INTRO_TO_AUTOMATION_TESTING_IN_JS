const HomeCampusPage = require('./home_campuse_page');
const HomePage = require('./home_page');

const items = {
  home: new HomePage(),
  campus: new HomeCampusPage(),
};
/**
 *
 * @param {'home' | 'campus'} name
 * @returns {HomePage | HomeCampusPage}
 */
function pages(name) {
  return items[name];
}

module.exports = { HomePage, HomeCampusPage, pages };
