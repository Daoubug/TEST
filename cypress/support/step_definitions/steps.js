import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';

// Login steps
Given('I am on the login page', () => {
  cy.visit('/');
});

When('I login with {string} and {string}', (username, password) => {
  cy.get('[data-test="username"]').type(username);
  cy.get('[data-test="password"]').type(password);
  cy.get('[data-test="login-button"]').click();
});

Then('I should see the products page', () => {
  cy.url().should('include', '/inventory.html');
  cy.get('.inventory_list').should('be.visible');
});

// Cart steps
When('I add {string} to cart', (productName) => {
  cy.contains('.inventory_item', productName)
    .find('[data-test^="add-to-cart"]')
    .click();
});

Then('the cart badge should show {string}', (count) => {
  cy.get('.shopping_cart_badge').should('have.text', count);
});

When('I open the shopping cart', () => {
  cy.get('.shopping_cart_link').click();
});

Then('I should see {int} items in cart', (count) => {
  cy.get('.cart_item').should('have.length', count);
});

// Checkout steps
When('I proceed to checkout', () => {
  cy.get('[data-test="checkout"]').click();
});

When('I enter checkout information {string} {string} {string}', (firstName, lastName, zipCode) => {
  cy.get('[data-test="firstName"]').type(firstName);
  cy.get('[data-test="lastName"]').type(lastName);
  cy.get('[data-test="postalCode"]').type(zipCode);
});

When('I continue to overview', () => {
  cy.get('[data-test="continue"]').click();
});

Then('I should see the checkout overview', () => {
  cy.url().should('include', '/checkout-step-two.html');
  cy.get('.summary_info').should('be.visible');
});

When('I finish the order', () => {
  cy.get('[data-test="finish"]').click();
});

Then('I should see {string} message', (message) => {
  cy.get('.complete-header').should('contain.text', message);
});

// Logout steps
When('I click the menu button', () => {
  cy.get('#react-burger-menu-btn').click();
});

When('I click logout', () => {
  cy.get('#logout_sidebar_link').click({ force: true });
});

Then('I should be on the login page', () => {
  cy.url().should('include', '/');
  cy.get('[data-test="login-button"]').should('be.visible');
});

// Error handling
Then('I should see error {string}', (errorMessage) => {
  cy.get('[data-test="error"]').should('contain.text', errorMessage);
});