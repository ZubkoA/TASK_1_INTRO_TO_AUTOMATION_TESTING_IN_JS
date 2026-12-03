module.exports = {
  EXPECTED_TITLE: 'Learn',
  SIDEBAR: {
    SAME_ITEMS: [
      { itemName: 'home', expectedTitle: 'Home | Learn' },
      { itemName: 'catalog', expectedTitle: 'Catalog | Explore | Learn' },
    ],
    NEW_ITEMS: [
      {
        itemName: 'campus',
        expectedTitle:
          'Industry-focused free IT courses for beginners | EPAM Campus',
      },
    ],
    AUTH_REQUIRED_ITEMS: [
      { itemName: 'myLearning', expectedTitle: 'My Learning | Learn' },
      { itemName: 'bookmarks', expectedTitle: 'Bookmarks | Learn' },
    ],
  },
  LEARNING_SECTION_NAVIGATION_ITEMS: [
    { itemName: 'itpu', expectedTitle: 'Main page' },
    {
      itemName: 'campus',
      expectedTitle:
        'Industry-focused free IT courses for beginners | EPAM Campus',
    },
    {
      itemName: 'learnOnRealProjects',
      expectedTitle: 'Discover Exciting Job Opportunities | EPAM Careers',
    },
    // { itemName: 'communityPlatform', expectedTitle: 'Community Platform' },
  ],
};
