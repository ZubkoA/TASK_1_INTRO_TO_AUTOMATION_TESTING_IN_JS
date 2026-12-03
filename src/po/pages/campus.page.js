const { browser } = require('@wdio/globals');

class CampusPage {
  open() {
    return browser.url('https://campus.epam.com/en');
  }
}

module.exports = CampusPage;
