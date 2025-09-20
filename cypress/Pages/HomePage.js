class HomePage {
  
  // Locators
  homePageTitle = '[data-test="title"]';
  SortDropdown = '[data-test="product-sort-container"]';
  logoutButton   = '[data-test="logout-sidebar-link"]';
  item_Image = '.inventory_item_img';
  item_Name = '.inventory_item_name ';
  item_Description = '.inventory_item_desc';
  item_Price = '.inventory_item_price';
  item_AddToCartButton = 'button[id^="add-to-cart"]'; 
  item_RemoveFromCart = 'button[id^="remove"]';

  // Methods
  CheckUrl() {
    cy.url().should('include', '/inventory')
  }
  
  VerifyItem1(){
    cy.get(this.item_Image).eq(0).should('be.visible')
    cy.get(this.item_Name).eq(0).should('be.visible').contains('Sauce Labs Backpack')
    cy.get(this.item_Description).eq(0).should('be.visible').contains('carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.')
    cy.get(this.item_Price).eq(0).should('be.visible').contains('$29.99')
    cy.get(this.item_AddToCartButton).eq(0).should('be.visible').contains('Add to cart')

  }
}

export default HomePage;
