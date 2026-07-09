import ConnexionPage from '../Pages/ConnexionPage';

describe('Connexion', () => {

  it('Connect user ', () => {
    ConnexionPage.login(
      Cypress.env('USERMAIL'),
      Cypress.env('PASSWORD')
    );
  });

});