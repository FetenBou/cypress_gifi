export class ConnexionPage {
  visit() {
    cy.visit('https://www.gifi.fr/');
  }

  acceptCookies() {
    cy.get('#didomi-notice-agree-button').click();
  }

  openLoginPage() {
    cy.contains('Mon compte').click();
  }

  fillEmail(email) {
    cy.get('input[name="email"]').type(email);
  }

  fillPassword(password) {
    cy.get('input[name="password"]').type(password, { log: false });
  }

  submit() {
    cy.contains('Me connecter').click();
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