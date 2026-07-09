export class FavoritesPage {
   
    AddToFavorite(){
        cy.get('.heart-path').first().click( {force: true});
    }

}
export default new FavoritesPage();