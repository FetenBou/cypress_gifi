export class SearchPage {
  search(product) {
    cy.get('input.search-field')
      .filter(':visible')
      .clear()
      .should('be.visible')
      .type(product);

    cy.get('button[aria-label="Lancer la recherche produit"]')
      .filter(':visible')
      .should('be.visible')
      .click();
  }

  sortByLowestPrice() {
    cy.get('.sort-order-btn').should('be.visible').click();
    cy.contains('label', 'Prix : croissant').should('be.visible').click();
  }
  sortByHighestPrice(){
    cy.get('.sort-order-btn').should('be.visible').click();
    cy.contains('label', 'Prix : décroissant').should('be.visible').click();
  }
   sortByMostpopularItem(){
    cy.get('.sort-order-btn').should('be.visible').click();
    cy.get('#most-popular-fictitious').should('be.visible').check({force: true});
              
}
 sortBynameAtoZ(){
    cy.get('.sort-order-btn').should('be.visible').click();
    cy.contains('label','Nom de produit de A à Z').should('be.visible').click();
              
}
sortBynameZtoA(){
    cy.get('.sort-order-btn').should('be.visible').click();
    cy.contains('label','Nom de produit de Z à A').should('be.visible').click();
              
}
sortBycolorBeige(){
    cy.contains('button', 'Filtrer').should('be.visible').click();
    cy.contains('Couleur').should('be.visible').click();
    cy.get('.swatch-circle-beige').should('be.visible').click();
    cy.get('.close').should('be.visible').click();
}
sortByPriceRange(value){
    cy.contains('button', 'Filtrer').should('be.visible').click();
    cy.contains('Prix').click();  
    cy.get('.range-max')
    
    .invoke('val', value)
    .trigger('input', {force: true} )
    .trigger('change', {force: true} );
    cy.get('.close').click();
}
}
export default new SearchPage();