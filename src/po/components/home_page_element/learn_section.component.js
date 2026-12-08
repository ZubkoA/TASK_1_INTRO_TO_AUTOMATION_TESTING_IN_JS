class LearnSection {
  get rootEl() {
    return $('[class*="LearnSection_wrapper"]');
  }

  item(param) {
    const selectors = {
      itpu: './/*[contains(text(), "ITPU")]',
      campus: './/*[contains(text(), "Campus")]',
      epamEkids: './/*[contains(text(), "EPAM E-kids")]',
      learnOnRealProjects: './/*[contains(text(), "Learn on real projects")]',
      communityPlatform: './/*[contains(text(), "Community platform")]',
    };
    return this.rootEl.$(selectors[param]);
  }

  async openItem(name) {
    const el = await this.item(name);
    await el.scrollIntoView();
    await el.click();
  }
}

module.exports = LearnSection;
