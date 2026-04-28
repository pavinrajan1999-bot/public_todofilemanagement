describe('Login Page',()=>{
  beforeEach(()=>{
    cy.visit('http://localhost:3000/public/frlogin');
  });
  it('shows error when email and password fields are empty',()=>{
    cy.contains('Login').click();
    cy.get('#result').should('contain','Fill all the required fields');
  });
  it('login successful',()=>{
    cy.get('#email').type('anu039@gmail.com').should('have.value','anu039@gmail.com');
    cy.get('#psw').type('anu#039').should('have.value','anu#039');
  });
  it('shows success message after signup',()=>{
    cy.intercept('POST','http://localhost:5000/api/login',{
      statusCode:200,
      body:{message:'Login Successfull'}
    });
    cy.get('#email').type('anu039@gmail.com');
    cy.get('#psw').type('anu#039');
    cy.contains('Login').click();
    cy.get('#result').should('contain','Login Successful');
  });
  it('redirects to login page',()=>{
    cy.intercept('POST','http://localhost:5000/api/files',{
    statusCode:200,
    body:{message:'Login Successful'}
  });
  cy.get('#email').type('anu039@gmail.com');
  cy.get('#psw').type('anu#039');
  cy.contains('Login').click();
  cy.url().should('include','http://localhost:3000/public/frtodo');
});
});