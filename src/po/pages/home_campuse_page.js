const CampusPage = require('./base_campus_page');

class HomeCampusPage extends CampusPage {
  constructor() {
    super('/en');
  }
}
module.exports = HomeCampusPage;
