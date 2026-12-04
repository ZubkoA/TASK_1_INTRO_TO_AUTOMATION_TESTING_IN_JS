class FooterCampus {
  get rootEl() {
    return $('div[class*="footer_footer-skills__"]');
  }
  get footerTitle() {
    return $('div[class*=class="footer_footer-title"]');
  }
  skillLink(url) {
    return this.rootEl.$(
      `[class*="footer_footer-skills_item"] a[href="${url}"]`,
    );
  }
  async navigateToSkill(url) {
    const link = await this.skillLink(url);
    await link.scrollIntoView();
    await link.click();
  }
}

module.exports = FooterCampus;
