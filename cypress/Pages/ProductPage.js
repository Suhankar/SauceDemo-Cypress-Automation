class PrdPage {
  
  // Locators
  Back_to_Products_Button = '[data-test="back-to-products"]';
  item_Image = '[data-test="item-sauce-labs-backpack-img"]';
  item_Name = '[data-test="inventory-item-name"]';
  item_Description = '[data-test="inventory-item-desc"]';
  item_Price = '[data-test="inventory-item-price"]';
  item_AddToCartButton = '[data-test="add-to-cart"]';


  // Methods

  ClickLogout(){
    cy.get(this.logoutButton).should('be.visible').contains('Logout').click()
  }
}

export default PrdPage;
