class SideBarComponent {
  get logo() {
    return $('a[href="https://learn.epam.com/start"]');
  }

  item(param) {
    const selectors = {
      home: '#START_BUTTON',
      myLearning: '#MY_LEARNING_BUTTON',
      catalog: '#EXPLORE_BUTTON',
      bookmarks: '#BOOKMARKS_BUTTON',
      campus: '#CAMPUS_BUTTON',
    };
    return $(selectors[param]);
  }

  get collapseMenu() {
    return $('div[data-testid="toggle-menu"]');
  }
}

module.exports = SideBarComponent;
