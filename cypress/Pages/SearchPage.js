export class SearchPage {
  search(product) {
    cy.get('input.search-field')
      .filter(':visible')
      .clear()
      .type(product);

    cy.get('button[aria-label="Lancer la recherche produit"]')
      .filter(':visible')
      .click();
  }

  sortByLowestPrice() {
    cy.get('.sort-order-btn').click();
    cy.contains('label', 'Prix : croissant').click();
  }
  sortByHighestPrice(){
    cy.get('.sort-order-btn').click();
    cy.contains('label', 'Prix : décroissant').click();
  }
   sortByMostpopularItem(){
    cy.get('.sort-order-btn').click();
    cy.get('#most-popular-fictitious').check({force: true});
              
}
 sortBynameAtoZ(){
    cy.get('.sort-order-btn').click();
    cy.contains('label','Nom de produit de A à Z').click();
              
}
sortBynameZtoA(){
    cy.get('.sort-order-btn').click();
    cy.contains('label','Nom de produit de Z à A').click();
              
}
sortBycolorBeige(){
    cy.contains('button', 'Filtrer').click();
    cy.contains('Couleur').click();
    cy.get('.swatch-circle-beige').click();
    cy.get('.close').click();
}
sortByPriceRange(value){
    cy.contains('button', 'Filtrer').click();
    cy.contains('Prix').click();  
    cy.get('.range-max')
    .invoke('val', value)
    .trigger('input', {force: true} )
    .trigger('change', {force: true} );
    cy.get('.close').click();
}
}
export default new SearchPage();