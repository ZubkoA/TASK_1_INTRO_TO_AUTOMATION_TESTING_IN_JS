class FooterCampus {
  constructor() {
    this.skillLinkSelector = '[class*="footer_footer-skills_item"] a';
  }
  get rootEl() {
    return $('div[class*="footer_footer-skills__"]');
  }
  get allSkillLinks() {
    return this.rootEl.$$('[class*="footer_footer-skills_item"] a');
  }
  skillLink(url) {
    return this.rootEl.$(`${this.skillLinkSelector}[href="${url}"]`);
  }

  async getAllHrefs() {
    const links = await this.allSkillLinks;
    const hrefPromises = Array.from(links).map((link) =>
      link.getAttribute('href'),
    );
    return Promise.all(hrefPromises);
  }

  async navigateToSkill(url) {
    const link = await this.skillLink(url);
    await link.scrollIntoView();
    await link.click();
  }
}

module.exports = FooterCampus;
