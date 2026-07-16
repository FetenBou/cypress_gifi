export class ConnexionPage {
  visit() {
    cy.visit('https://www.gifi.fr/');
     cy.url().should('eq','https://www.gifi.fr/')
  }

  acceptCookies() {
    cy.get('#didomi-notice-agree-button').should('be.visible').click();
  }

  openLoginPage() {
    cy.contains('Mon compte').should('be.visible').click();
  }

  fillEmail(email) {
    cy.get('input[name="email"]').should('be.visible').type(email);
  }

  fillPassword(password) {
    cy.get('input[name="password"]').should('be.visible').type(password, { log: false });
  }

  submit() {
    cy.contains('Me connecter').should('be.visible').click();
  }

  login(email, password) {
    this.visit();
    this.acceptCookies();
    this.openLoginPage();
    this.fillEmail(email);
    this.fillPassword(password);
    this.submit();
  }
}

export default new ConnexionPage();