describe('Signup Page', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000/public/frsignup');
  });

  it('shows error when all fields are empty', () => {
    cy.contains('Signup').click();
    cy.get('#result').should('contain', 'Fill all the required fields');
  });

  it('shows error when username is empty', () => {
    cy.get('#email').type('anu039@gmail.com');
    cy.get('#psw').type('anu#039');
    cy.contains('Signup').click();
    cy.get('#result').should('contain', 'Fill all the required fields');
  });

  it('shows error when email is empty', () => {
    cy.get('#username').type('anu');
    cy.get('#psw').type('anu#039');
    cy.contains('Signup').click();
    cy.get('#result').should('contain', 'Fill all the required fields');
  });

  it('shows error when password is empty', () => {
    cy.get('#username').type('anu');
    cy.get('#email').type('anu039@gmail.com');
    cy.contains('Signup').click();
    cy.get('#result').should('contain', 'Fill all the required fields');
  });

  it('accepts input values', () => {
    cy.get('#username').type('anu').should('have.value', 'anu');
    cy.get('#email').type('anu039@gmail.com').should('have.value', 'anu039@gmail.com');
    cy.get('#psw').type('anu#039').should('have.value', 'anu#039');
  });

  it('shows success message after signup', () => {
    cy.intercept('POST', 'http://localhost:5000/api/signup', {
      statusCode: 200,
      body: { message: 'Signup completed' }
    });

    cy.get('#username').type('anu');
    cy.get('#email').type('anu039@gmail.com');
    cy.get('#psw').type('anu#039');
    cy.contains('Signup').click();

    cy.get('#result').should('contain', 'Signup completed');
  });

  it('redirects to login page after successful signup', () => {
    cy.intercept('POST', 'http://localhost:5000/api/signup', {
      statusCode: 200,
      body: { message: 'Signup completed' }
    });

    cy.get('#username').type('anu');
    cy.get('#email').type('anu039@gmail.com');
    cy.get('#psw').type('anu#039');
    cy.contains('Signup').click();

    cy.url().should('include', 'http://localhost:3000/public/frlogin');
  });

  it('shows error message when signup fails', () => {
    cy.intercept('POST', 'http://localhost:5000/api/signup', {
      statusCode: 400,
      body: { message: 'Email already exists' }
    }).as('signupRequest');

    cy.get('#username').type('anu');
    cy.get('#email').type('anu039@gmail.com');
    cy.get('#psw').type('anu#039');
    cy.contains('Signup').click();
    cy.wait('@signupRequest');
    cy.get('#result')
    .should('be.visible')
    .and('contain.text','Signup failed');
  });
});