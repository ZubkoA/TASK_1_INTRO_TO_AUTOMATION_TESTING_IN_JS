class SideBarComponent {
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
}

module.exports = SideBarComponent;
