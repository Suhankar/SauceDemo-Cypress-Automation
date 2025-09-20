// POM Imports
import LoginPage from 'C:/Studies/Demo Application/SauceDemo/cypress/Pages/LoginPage.js'
import HomePage from 'C:/Studies/Demo Application/SauceDemo/cypress/Pages/HomePage.js'
import Header from 'C:/Studies/Demo Application/SauceDemo/cypress/Pages/Header.js'
import Footer from 'C:/Studies/Demo Application/SauceDemo/cypress/Pages/Footer.js'
import Menu from 'C:/Studies/Demo Application/SauceDemo/cypress/Pages/Menu.js'
import PrdPage from '../Pages/ProductPage.js'
import CartPage from '../Pages/CartPage.js'
import ShippingInfoPage from '../Pages/ShippingInfoPage.js'
import CheckoutPage from '../Pages/Checkout.js'
import Checkout_CompletePage from '../Pages/Checkout_CompletePage.js'
describe('SauceDemo', () => {
  //POM Delcaration
  const loginPage = new LoginPage()
  const homePage = new HomePage()
  const menu = new Menu()
  const header = new Header()
  const footer = new Footer()
  const prdPage = new PrdPage()
  const cartPage = new CartPage()
  const shippingInfoPage = new ShippingInfoPage()
  const checkoutPage = new CheckoutPage()
  const checkout_completePage = new Checkout_CompletePage()
  //Page Hook
  beforeEach(() => {
    loginPage.visit()
  })
/***********************************************************************Verify Login Page*************************************************************************************/
  it('Verify Login Page', () => {
    loginPage.LoginPageLogo
    cy.get(loginPage.usernameInput).should('be.visible')
    cy.get(loginPage.passwordInput).should('be.visible')
    cy.get(loginPage.loginButton).should('be.visible')
  })
/***********************************************************************Verify Login Functionality*************************************************************************************/
  it('Verify Login Functionality', () => {
    loginPage.LoginPageHeader()
    loginPage.EnterUsername('standard_user')
    loginPage.EnterPassword('secret_sauce')
    loginPage.ClickLogin()
    homePage.CheckUrl()
    header.ClickMenu()
  })
/***********************************************************************Verify Home Page*************************************************************************************/
  it('Verify Home Page', () => {
    loginPage.LoginPageHeader()
    loginPage.EnterUsername('standard_user')
    loginPage.EnterPassword('secret_sauce')
    loginPage.ClickLogin()
    homePage.CheckUrl()
    header.PageHeader()
    cy.get(header.menuButton).should('be.visible')
    cy.get(header.CartButton).should('be.visible')
    cy.get(homePage.homePageTitle).should('be.visible').contains('Products')
    cy.get(homePage.SortDropdown).should('be.visible')
    homePage.VerifyItem1()
    footer.PageFooter()
  })
/***********************************************************************Verify Failed Test Case for Screenshot*************************************************************************************/
  it('Verify Failed Test Case for Screenshot', () => {
    loginPage.LoginPageHeader()
    loginPage.EnterUsername('standard_user')
    loginPage.EnterPassword('secret_sauce')
    loginPage.ClickLogin()
    homePage.CheckUrl()
    header.PageHeader()
    cy.get(header.menuButton).should('be.visible').contains('ACAa')
    cy.get(header.CartButton).should('be.visible')
    cy.get(homePage.homePageTitle).should('be.visible').contains('Products')
    cy.get(homePage.SortDropdown).should('be.visible')
    homePage.VerifyItem1()
    footer.PageFooter()
  })
/***********************************************************************Verify Menu*************************************************************************************/
  it('Verify Menu', () => {
    loginPage.LoginPageHeader()
    loginPage.EnterUsername('standard_user')
    loginPage.EnterPassword('secret_sauce')
    loginPage.ClickLogin()
    homePage.CheckUrl()
    header.ClickMenu()
    cy.get(menu.all_items).should('be.visible').contains('All Items')
    cy.get(menu.about).should('be.visible').contains('About')
    cy.get(menu.logoutButton).should('be.visible').contains('Logout')
    cy.get(menu.closeMenu).should('be.visible')
  })
/***********************************************************************Verify Logout Functionality*************************************************************************************/
  it('Verify Logout Functionality', () => {
    loginPage.LoginPageHeader()
    loginPage.EnterUsername('standard_user')
    loginPage.EnterPassword('secret_sauce')
    loginPage.ClickLogin()
    homePage.CheckUrl()
    header.ClickMenu()
    menu.ClickLogout()
    cy.url().should('eq', 'https://www.saucedemo.com/')
    loginPage.LoginPageHeader()
  })
/***********************************************************************Verify Product Page*************************************************************************************/
  it('Verify Product Page ', () => {
    //Login
    loginPage.LoginPageHeader()
    loginPage.EnterUsername('standard_user')
    loginPage.EnterPassword('secret_sauce')
    loginPage.ClickLogin()
    homePage.CheckUrl()

    //Capturing the details of Product
    cy.get(homePage.item_Name).eq(0).invoke('text').then((name) => {
      cy.wrap(name.trim()).as('productName')
    })
    cy.get(homePage.item_Description).eq(0).invoke('text').then((desc) => {
      cy.wrap(desc.trim()).as('productDesc')
    })
    cy.get(homePage.item_Price).eq(0).invoke('text').then((price) => {
      cy.wrap(price.trim()).as('productPrice')
    })
    //Navigating to Prd Page
    cy.get(homePage.item_Name).eq(0).click()
    cy.url().should('include', '/inventory-item.html?id=4')
    header.PageHeader()
    cy.get(header.menuButton).should('be.visible')
    cy.get(header.CartButton).should('be.visible')
    cy.get(prdPage.Back_to_Products_Button).should('be.visible')
    cy.get(prdPage.item_Image).should('be.visible')

    //Verify the Content
    cy.get('@productName').then((productName) => {
      cy.get(prdPage.item_Name).invoke('text').should('eq', productName)
    })
    cy.get('@productDesc').then((productDesc) => {
      cy.get(prdPage.item_Description).invoke('text').should('eq', productDesc)
    })
    cy.get('@productPrice').then((productPrice) => {
      cy.get(prdPage.item_Price).invoke('text').should('eq', productPrice)
    })
    cy.get(prdPage.item_AddToCartButton).should('be.visible').contains('Add to cart')
    footer.PageFooter()
  })
/***********************************************************************Verify Cart Badge Number*************************************************************************************/
  it('Verify Cart Badge Number', () => {
    loginPage.LoginPageHeader()
    loginPage.EnterUsername('standard_user')
    loginPage.EnterPassword('secret_sauce')
    loginPage.ClickLogin()
    homePage.CheckUrl()
    cy.get(homePage.item_AddToCartButton).eq(0).should('be.visible').contains('Add to cart').click()
    cy.get(header.CartBadge).should('be.visible').contains('1')
    cy.get(homePage.item_AddToCartButton).eq(1).should('be.visible').contains('Add to cart').click()
    cy.get(header.CartBadge).should('be.visible').contains('2')
    cy.get(homePage.item_RemoveFromCart).should('be.visible').contains('Remove').click()
    cy.get(header.CartBadge).should('be.visible').contains('1')
  })
/***********************************************************************Verify Add to Cart for product*************************************************************************************/
  it('Verify Add to Cart for product', () => {
    loginPage.LoginPageHeader()
    loginPage.EnterUsername('standard_user')
    loginPage.EnterPassword('secret_sauce')
    loginPage.ClickLogin()
    homePage.CheckUrl()
    //Capturing the details of Product
    cy.get(homePage.item_Name).eq(0).invoke('text').then((name) => {
      cy.wrap(name.trim()).as('productName')
    })
    cy.get(homePage.item_Description).eq(0).invoke('text').then((desc) => {
      cy.wrap(desc.trim()).as('productDesc')
    })
    cy.get(homePage.item_Price).eq(0).invoke('text').then((price) => {
      cy.wrap(price.trim()).as('productPrice')
    })
    cy.get(homePage.item_AddToCartButton).eq(0).should('be.visible').contains('Add to cart').click()
    cy.get(header.CartButton).should('be.visible').click()
    cy.url().should('include', '/cart')
    header.PageHeader()
    cy.get(header.menuButton).should('be.visible')
    cy.get(header.CartButton).should('be.visible')
    cy.get(header.CartBadge).should('be.visible').contains('1')
    cy.get(cartPage.Page_Title).should('be.visible').contains('Your Cart')
    cy.get(cartPage.Qty_Lable).should('be.visible').contains('QTY')
    cy.get(cartPage.Desc_Lable).should('be.visible').contains('Description')
    cy.get(cartPage.Cont_Shopping_Buton).should('be.visible').contains('Continue Shopping')
    cy.get(cartPage.ChecoutButton).should('be.visible').contains('Checkout')
    cy.get(cartPage.Item_Qty).eq(0).should('be.visible').contains('1')
     //Verify the Content
    cy.get('@productName').then((productName) => {
      cy.get(cartPage.Item_Name).invoke('text').should('eq', productName)
    })
    cy.get('@productDesc').then((productDesc) => {
      cy.get(cartPage.Item_Desc).invoke('text').should('eq', productDesc)
    })
    cy.get('@productPrice').then((productPrice) => {
      cy.get(cartPage.Item_Price).invoke('text').should('eq', productPrice)
    })
    cy.get(cartPage.Item_Remove_Buton).eq(0).should('be.visible').contains('Remove')
    footer.PageFooter()
  })
/***********************************************************************Verify Add to Cart for Multiple product*************************************************************************************/
  it('Verify Add to Cart for 2 product', () => {
    loginPage.LoginPageHeader()
    loginPage.EnterUsername('standard_user')
    loginPage.EnterPassword('secret_sauce')
    loginPage.ClickLogin()
    homePage.CheckUrl()
    //Capturing the details of Product 1
    cy.get(homePage.item_Name).eq(0).invoke('text').then((name) => {
      cy.wrap(name.trim()).as('productName1')
    })
    cy.get(homePage.item_Description).eq(0).invoke('text').then((desc) => {
      cy.wrap(desc.trim()).as('productDesc1')
    })
    cy.get(homePage.item_Price).eq(0).invoke('text').then((price) => {
      cy.wrap(price.trim()).as('productPrice1')
    })
    cy.get(homePage.item_AddToCartButton).eq(0).should('be.visible').contains('Add to cart').click()
    //Capturing the details of Product 2
    cy.get(homePage.item_Name).eq(1).invoke('text').then((name) => {
      cy.wrap(name.trim()).as('productName2')
    })
    cy.get(homePage.item_Description).eq(1).invoke('text').then((desc) => {
      cy.wrap(desc.trim()).as('productDesc2')
    })
    cy.get(homePage.item_Price).eq(1).invoke('text').then((price) => {
      cy.wrap(price.trim()).as('productPrice2')
    })
    cy.get(homePage.item_AddToCartButton).eq(0).should('be.visible').contains('Add to cart').click()
    cy.get(header.CartButton).should('be.visible').click()
    cy.url().should('include', '/cart')
    header.PageHeader()
    cy.get(header.menuButton).should('be.visible')
    cy.get(header.CartButton).should('be.visible')
    cy.get(header.CartBadge).should('be.visible').contains('2')
    cy.get(cartPage.Page_Title).should('be.visible').contains('Your Cart')
    cy.get(cartPage.Qty_Lable).should('be.visible').contains('QTY')
    cy.get(cartPage.Desc_Lable).should('be.visible').contains('Description')
    cy.get(cartPage.Cont_Shopping_Buton).should('be.visible').contains('Continue Shopping')
    cy.get(cartPage.ChecoutButton).should('be.visible').contains('Checkout')
    //Verify the Content of Product 1
    cy.get(cartPage.Item_Qty).eq(0).should('be.visible').contains('1')
    cy.get('@productName1').then((productName) => {
      cy.get(cartPage.Item_Name).eq(0).invoke('text').should('eq', productName)
    })
    cy.get('@productDesc1').then((productDesc) => {
      cy.get(cartPage.Item_Desc).eq(0).invoke('text').should('eq', productDesc)
    })
    cy.get('@productPrice1').then((productPrice) => {
      cy.get(cartPage.Item_Price).eq(0).invoke('text').should('eq', productPrice)
    })
    cy.get(cartPage.Item_Remove_Buton).eq(0).should('be.visible').contains('Remove')
    //Verify the Content of Product 2
    cy.get(cartPage.Item_Qty).eq(0).should('be.visible').contains('1')
    cy.get('@productName2').then((productName) => {
      cy.get(cartPage.Item_Name).eq(1).invoke('text').should('eq', productName)
    })
    cy.get('@productDesc2').then((productDesc) => {
      cy.get(cartPage.Item_Desc).eq(1).invoke('text').should('eq', productDesc)
    })
    cy.get('@productPrice2').then((productPrice) => {
      cy.get(cartPage.Item_Price).eq(1).invoke('text').should('eq', productPrice)
    })
    cy.get(cartPage.Item_Remove_Buton).eq(1).should('be.visible').contains('Remove')
    footer.PageFooter()
  })
/***********************************************************************Verify Shipping Page*************************************************************************************/
  it('Verify Shipping Page', () => {
    loginPage.LoginPageHeader()
    loginPage.EnterUsername('standard_user')
    loginPage.EnterPassword('secret_sauce')
    loginPage.ClickLogin()
    homePage.CheckUrl()
    cy.get(homePage.item_AddToCartButton).eq(0).should('be.visible').contains('Add to cart').click()
    cy.get(header.CartButton).should('be.visible').click()
    cy.url().should('include', '/cart')
    cy.get(cartPage.ChecoutButton).should('be.visible').click()
    cy.url().should('include', '/checkout-step-one')
    cy.get(shippingInfoPage.Page_Title).should('be.visible').contains('Checkout: Your Information')
    cy.get(shippingInfoPage.First_name).should('be.visible')
    cy.get(shippingInfoPage.Last_name).should('be.visible')
    cy.get(shippingInfoPage.zipcode).should('be.visible')
    cy.get(shippingInfoPage.cancel_button).should('be.visible').contains("Cancel")
    cy.get(shippingInfoPage.continue_button).should('be.visible').contains("Continue")
    footer.PageFooter()
  })
/***********************************************************************Verify Checkout Page************************************************************************************/
  it('Verify Checkout Page', () => {
    let prd_price;
    loginPage.LoginPageHeader()
    loginPage.EnterUsername('standard_user')
    loginPage.EnterPassword('secret_sauce')
    loginPage.ClickLogin()
    homePage.CheckUrl()
    //Capturing the details of Product
    cy.get(homePage.item_Name).eq(0).invoke('text').then((name) => {
      cy.wrap(name.trim()).as('productName')
    })
    cy.get(homePage.item_Description).eq(0).invoke('text').then((desc) => {
      cy.wrap(desc.trim()).as('productDesc')
    })
    cy.get(homePage.item_Price).eq(0).invoke('text').then((price) => {
      cy.wrap(price.trim()).as('productPrice')
      prd_price = parseFloat(price.replace(/[^0-9.]/g, '')); 
    })
    cy.get(homePage.item_AddToCartButton).eq(0).should('be.visible').contains('Add to cart').click()
    cy.get(header.CartButton).should('be.visible').click()
    cy.url().should('include', '/cart')
    cy.get(cartPage.ChecoutButton).should('be.visible').click()
    cy.url().should('include', '/checkout-step-one')
    cy.get(shippingInfoPage.First_name).should('be.visible').type('John')
    cy.get(shippingInfoPage.Last_name).should('be.visible').type('Paul')
    cy.get(shippingInfoPage.zipcode).should('be.visible').type('765432')
    cy.get(shippingInfoPage.continue_button).should('be.visible').contains("Continue").click()
    cy.url().should('include', '/checkout-step-two')
    header.PageHeader()
    cy.get(header.menuButton).should('be.visible')
    cy.get(header.CartButton).should('be.visible')
    cy.get(header.CartBadge).should('be.visible').contains('1')
    cy.get(checkoutPage.Page_Title).should('be.visible').contains('Checkout: Overview')
    cy.get(checkoutPage.Qty_Lable).should('be.visible').contains('QTY')
    cy.get(checkoutPage.Desc_Lable).should('be.visible').contains('Description')
    //Verify the Content of Product
    cy.get(checkoutPage.Item_Qty).eq(0).should('be.visible').contains('1')
    cy.get('@productName').then((productName) => {
      cy.get(checkoutPage.Item_Name).eq(0).invoke('text').should('eq', productName)
    })
    cy.get('@productDesc').then((productDesc) => {
      cy.get(checkoutPage.Item_Desc).eq(0).invoke('text').should('eq', productDesc)
    })
    cy.get('@productPrice').then((productPrice) => {
      cy.get(checkoutPage.Item_Price).eq(0).invoke('text').should('eq', productPrice)
    })
    cy.get(checkoutPage.Payment_Lable).should('be.visible').contains('Payment Information:')
    cy.get(checkoutPage.Payment_Value).should('be.visible')
    cy.get(checkoutPage.Shipping_Lable).should('be.visible').contains('Shipping Information:')
    cy.get(checkoutPage.Shipping_Value).should('be.visible').contains('Free Pony Express Delivery!')
    cy.get(checkoutPage.Total_Price_Lable).should('be.visible').contains('Price Total')
    cy.get(checkoutPage.Sum_Of_all_Product_Price)
    .invoke('text')
    .then((actualText) => {
      const expectedText = "Item total: $" + (prd_price).toFixed(2);
      expect(actualText.trim()).to.eq(expectedText);
    })
    cy.get(checkoutPage.Tax_Value)
    .invoke('text')
    .then((actualText) => {
      const expectedText = "Tax: $" + ((prd_price)*0.08).toFixed(2);
      expect(actualText.trim()).to.eq(expectedText);
    })
    
    cy.get(checkoutPage.Total_Value)
    .invoke('text')
    .then((actualText) => {
      const expectedText = "Total: $" + ((prd_price)*1.08).toFixed(2);
      expect(actualText.trim()).to.eq(expectedText);
    })
    cy.get(checkoutPage.cancel_button).should('be.visible').contains("Cancel")
    cy.get(checkoutPage.Finish_button).should('be.visible').contains("Finish")
    footer.PageFooter()
  })
/***********************************************************************Verify Checkout Complete************************************************************************************/
  it('Verify Checkout Complete', () => {
    let prd_price;
    loginPage.LoginPageHeader()
    loginPage.EnterUsername('standard_user')
    loginPage.EnterPassword('secret_sauce')
    loginPage.ClickLogin()
    homePage.CheckUrl()
    cy.get(homePage.item_AddToCartButton).eq(0).should('be.visible').contains('Add to cart').click()
    cy.get(header.CartButton).should('be.visible').click()
    cy.url().should('include', '/cart')
    cy.get(cartPage.ChecoutButton).should('be.visible').click()
    cy.url().should('include', '/checkout-step-one')
    cy.get(shippingInfoPage.First_name).should('be.visible').type('John')
    cy.get(shippingInfoPage.Last_name).should('be.visible').type('Paul')
    cy.get(shippingInfoPage.zipcode).should('be.visible').type('765432')
    cy.get(shippingInfoPage.continue_button).should('be.visible').contains("Continue").click()
    cy.url().should('include', '/checkout-step-two')
    cy.get(checkoutPage.Finish_button).should('be.visible').contains("Finish").click()
    cy.url().should('include', '/checkout-complete')
    header.PageHeader()
    cy.get(header.menuButton).should('be.visible')
    cy.get(header.CartButton).should('be.visible')
    cy.get(checkout_completePage.Page_Title).should('be.visible').contains('Checkout: Complete!')
    cy.get(checkout_completePage.Tick_box).should('be.visible')
    cy.get(checkout_completePage.Thank_you_note).should('be.visible').contains('Thank you for your order!')
    cy.get(checkout_completePage.Order_info).should('be.visible').contains('Your order has been dispatched, and will arrive just as fast as the pony can get there!')
    cy.get(checkout_completePage.Back_Home).should('be.visible').contains('Back Home')
    footer.PageFooter()
  })
/***********************************************************************Verify E2E flow for purchasing 2 product********************************************************************/
  it('Verify E2E flow for purchasing 2 product', () => {
    let prd_price1, prd_price2;
    loginPage.LoginPageHeader()
    loginPage.EnterUsername('standard_user')
    loginPage.EnterPassword('secret_sauce')
    loginPage.ClickLogin()
    homePage.CheckUrl()
    //Capturing the details of Product 1
    cy.get(homePage.item_Name).eq(0).invoke('text').then((name1) => {
      cy.wrap(name1.trim()).as('productName1')
    })
    cy.get(homePage.item_Description).eq(0).invoke('text').then((desc1) => {
      cy.wrap(desc1.trim()).as('productDesc1')
    })
    cy.get(homePage.item_Price).eq(0).invoke('text').then((price1) => {
      cy.wrap(price1.trim()).as('productPrice1')
      prd_price1 = parseFloat(price1.replace(/[^0-9.]/g, '')); 
    })
    //Capturing the details of Product 2
    cy.get(homePage.item_Name).eq(1).invoke('text').then((name2) => {
      cy.wrap(name2.trim()).as('productName2')
    })
    cy.get(homePage.item_Description).eq(1).invoke('text').then((desc2) => {
      cy.wrap(desc2.trim()).as('productDesc2')
    })
    cy.get(homePage.item_Price).eq(1).invoke('text').then((price2) => {
      cy.wrap(price2.trim()).as('productPrice2')
      prd_price2 = parseFloat(price2.replace(/[^0-9.]/g, '')); 
    })
    cy.get(homePage.item_AddToCartButton).eq(0).should('be.visible').contains('Add to cart').click()
    cy.get(homePage.item_AddToCartButton).eq(0).should('be.visible').contains('Add to cart').click()
    cy.get(header.CartButton).should('be.visible').click()
    cy.url().should('include', '/cart')
    cy.get(cartPage.ChecoutButton).should('be.visible').click()
    cy.url().should('include', '/checkout-step-one')
    cy.get(shippingInfoPage.First_name).should('be.visible').type('John')
    cy.get(shippingInfoPage.Last_name).should('be.visible').type('Paul')
    cy.get(shippingInfoPage.zipcode).should('be.visible').type('765432')
    cy.get(shippingInfoPage.continue_button).should('be.visible').contains("Continue").click()
    cy.url().should('include', '/checkout-step-two')
    //Verify the Content of Product 1
    cy.get(checkoutPage.Item_Qty).eq(0).should('be.visible').contains('1')
    cy.get('@productName1').then((productName1) => {
      cy.get(checkoutPage.Item_Name).eq(0).invoke('text').should('eq', productName1)
    })
    cy.get('@productDesc1').then((productDesc1) => {
      cy.get(checkoutPage.Item_Desc).eq(0).invoke('text').should('eq', productDesc1)
    })
    cy.get('@productPrice1').then((productPrice1) => {
      cy.get(checkoutPage.Item_Price).eq(0).invoke('text').should('eq', productPrice1)
    })
    //Verify the Content of Product 2
    cy.get(checkoutPage.Item_Qty).eq(0).should('be.visible').contains('1')
    cy.get('@productName2').then((productName2) => {
      cy.get(checkoutPage.Item_Name).eq(1).invoke('text').should('eq', productName2)
    })
    cy.get('@productDesc2').then((productDesc2) => {
      cy.get(checkoutPage.Item_Desc).eq(1).invoke('text').should('eq', productDesc2)
    })
    cy.get('@productPrice2').then((productPrice2) => {
      cy.get(checkoutPage.Item_Price).eq(1).invoke('text').should('eq', productPrice2)
    })
    cy.get(checkoutPage.Sum_Of_all_Product_Price)
    .invoke('text')
    .then((actualText) => {
      const expectedText = "Item total: $" + (prd_price1 + prd_price2).toFixed(2);
      expect(actualText.trim()).to.eq(expectedText);
    })
    cy.get(checkoutPage.Tax_Value)
    .invoke('text')
    .then((actualText) => {
      const expectedText = "Tax: $" + ((prd_price1 + prd_price2)*0.08).toFixed(2);
      expect(actualText.trim()).to.eq(expectedText);
    })
    
    cy.get(checkoutPage.Total_Value)
    .invoke('text')
    .then((actualText) => {
      const expectedText = "Total: $" + ((prd_price1 + prd_price2)*1.08).toFixed(2);
      expect(actualText.trim()).to.eq(expectedText);
    })
    cy.get(checkoutPage.Finish_button).should('be.visible').contains("Finish").click()
    cy.url().should('include', '/checkout-complete')
    cy.get(checkout_completePage.Back_Home).should('be.visible').contains('Back Home').click()
    homePage.CheckUrl()
    header.ClickMenu()
    menu.ClickLogout()
    cy.url().should('eq', 'https://www.saucedemo.com/')
    loginPage.LoginPageHeader()
  })
})