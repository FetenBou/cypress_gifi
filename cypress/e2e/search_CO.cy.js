import ConnexionPage from '../Pages/ConnexionPage';
import SearchPage from '../Pages/SearchPage';
import FavoritesPage from '../Pages/FavoritesPage';

describe('Search', () => {
 it('Search for a product', () => {
    
      ConnexionPage.login(
          Cypress.env('USERMAIL'),
          Cypress.env('PASSWORD')
        );

    SearchPage.search('vase');
    SearchPage.sortBycolorBeige();
    SearchPage.sortByPriceRange(60);
  });

 it('Add product to favorite', () => {
     ConnexionPage.login(
          Cypress.env('USERMAIL'),
          Cypress.env('PASSWORD')
        );

    SearchPage.search('vase');
    SearchPage.sortBycolorBeige();
    SearchPage.sortByPriceRange(60);
    
     FavoritesPage.AddToFavorite()
  });

});