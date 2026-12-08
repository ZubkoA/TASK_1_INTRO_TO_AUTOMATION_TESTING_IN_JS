const BasePage = require('./base_page');
const { LearnSection, BurgerMenu } = require('../components');

class HomePage extends BasePage {
  constructor() {
    super('/start');
    this.learnSection = new LearnSection();
    this.burgerMenu = new BurgerMenu();
  }
}

module.exports = HomePage;
