export class FavoritesPage {
   
    AddToFavorite(){
        cy.get('.heart-path').first().should('be.visible').click( {force: true});
    }

}
export default new FavoritesPage();