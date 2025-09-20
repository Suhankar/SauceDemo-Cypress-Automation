class Footer {
  
  // Locators
  Footer = '[data-test="footer"]';
  twitterLogo = '[data-test="social-twitter"]';
  facebookLogo = '[data-test="social-facebook"]';
  linkedInLogo =  '[data-test="social-linkedin"]';
  copywrite = '[data-test="footer-copy"]';


  // Methods
   PageFooter(){
    cy.get(this.Footer).should('be.visible').contains('© 2025 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy')
    cy.get(this.twitterLogo).should('be.visible')
    cy.get(this.facebookLogo).should('be.visible')
    cy.get(this.copywrite).should('be.visible')
  }
  

}

export default Footer;