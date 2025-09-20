class LoginPage {
  
  // Locators
  loginPageHeader = '.login_logo';
  usernameInput = '[data-test="username"]';
  passwordInput = '[data-test="password"]';
  loginButton   = '[data-test="login-button"]';

  // Methods
  visit() {
    cy.visit('https://www.saucedemo.com')
  }
  LoginPageHeader(){
    cy.get(this.loginPageHeader).should('be.visible').contains('Swag Labs')
  }

  EnterUsername(username) {
    cy.get(this.usernameInput).type(username)
  }

  EnterPassword(password) {
    cy.get(this.passwordInput).type(password)
  }
  ClickLogin() {
    cy.get(this.loginButton).click()
  }

}

export default LoginPage;
