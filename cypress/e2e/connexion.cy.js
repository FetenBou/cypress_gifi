describe('connexion ', () => {
 

  it('connexion ', () => { 
     cy.visit('https://www.gifi.fr/');
     cy.get('#didomi-notice-agree-button').click();
     cy.contains('Mon compte').click();
     cy.get('input[name="email"]').type(Cypress.env('USERMAIL'));
     cy.get('input[name="password"]').type(Cypress.env('PASSWORD'), { log: false });
     cy.contains('Me connecter').click();


  })
})
