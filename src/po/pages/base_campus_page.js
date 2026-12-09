const { browser } = require('@wdio/globals');
const { CAMPUS_URL } = require('../../data/url');
const { HeaderCampus, FooterCampus } = require('../components');

class CampusPage {
  constructor(url) {
    this.url = url;
    this.headerCampus = new HeaderCampus();
    this.footerCampus = new FooterCampus();
  }

  open() {
    return browser.url(`${CAMPUS_URL}${this.url}`);
  }
}

module.exports = CampusPage;
