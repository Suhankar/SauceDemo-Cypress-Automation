class Menu {
  
  // Locators
  all_items = '[data-test="inventory-sidebar-link"]';
  about = '[data-test="about-sidebar-link"]';
  logoutButton  = '[data-test="logout-sidebar-link"]';
  closeMenu = '#react-burger-cross-btn';


  // Methods

  ClickLogout(){
    cy.get(this.logoutButton).should('be.visible').contains('Logout').click()
  }
}

export default Menu;
