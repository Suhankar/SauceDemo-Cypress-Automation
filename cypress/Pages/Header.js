class Header {
  
  // Locators
  homePageHeader = '.app_logo';
  menuButton = '#react-burger-menu-btn';
  CartButton = '[data-test="shopping-cart-link"]';
  CartBadge = '[data-test="shopping-cart-badge"]';


  // Methods
  PageHeader(){
    cy.get(this.homePageHeader).should('be.visible').contains('Swag Labs')
  }
  ClickMenu(){
    cy.get(this.menuButton).should('be.visible').click()
  }
  

}

export default Header;