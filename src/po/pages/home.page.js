const BasePage = require('./base.page');
const { LearnSection, HamburgerMenu } = require('../components');

class HomePage extends BasePage {
  constructor() {
    super('/start');
    this.learnSection = new LearnSection();
    this.hamburgerMenu = new HamburgerMenu();
  }
}

module.exports = HomePage;
