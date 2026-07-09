describe('open url ', () => {
 

  it('open url ', () => {

     cy.visit('https://www.gifi.fr/');
     cy.get('#didomi-notice-agree-button').click();
     cy.get('#store-postal-code').type('94300')
     cy.get('button[name="search-button"]').click({force: true})
     cy.get('#input-0000001715').check()
     cy.get('#input-0000001715', { timeout: 10000 })
     .should('be.checked')
     cy.get('button.select-store')
  .should('be.visible')
  .and('not.be.disabled')
  .click()
cy.get('input.search-field')  
  .filter(':visible')
  .type('vase')

cy.get('button[aria-label="Lancer la recherche produit"]')
  .filter(':visible')
  .click();
    cy.get('.sort-order-btn').click();
    cy.contains('label', 'Prix : croissant').click();
  })
})