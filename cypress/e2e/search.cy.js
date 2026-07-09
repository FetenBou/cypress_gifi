import ConnexionPage from '../Pages/ConnexionPage';
import SearchPage from '../Pages/SearchPage';

describe('Search', () => {
     it('Search for a product', () => {
    ConnexionPage.visit();
    ConnexionPage.acceptCookies();
    SearchPage.search('vase');
    /*SearchPage.sortByLowestPrice();
    cy.wait(5000);
    SearchPage.sortByHighestPrice();
    cy.wait(5000);
    SearchPage.sortByMostpopularItem();
    cy.wait(5000);
    SearchPage.sortBynameAtoZ();
    cy.wait(5000);
    SearchPage.sortBynameZtoA();*/

    SearchPage.sortBycolorBeige();
    SearchPage.sortByPriceRange(60);
  });
});