describe('Todo File Manager', () => {
  const testFile = 'Report-Final.docx';

  beforeEach(() => {
    cy.visit('http://localhost:3000/public/frtodo');
  });
  it('uploads Report-Final.docx', () => {
    cy.on('window:alert', (text) => {
      expect(text.toLowerCase()).to.include('uploaded');
    });

    cy.get('input[type="file"]').selectFile(`cypress/fixtures/${testFile}`);
    cy.contains('Upload').click();
    cy.get('#fileList', { timeout: 10000 })
      .should('contain', testFile);
  });

  it('downloads Report-Final.docx', () => {
    cy.get('input[type="file"]').selectFile(`cypress/fixtures/${testFile}`);
    cy.contains('Upload').click();
    cy.get('#fileList', { timeout: 10000 })
      .should('contain', testFile);
    cy.contains('Download').click();
    cy.log("Download button clicked successfully");

  });
it('deletes file after clicking OK in popup', () => {
  cy.get('input[type="file"]').selectFile(`cypress/fixtures/${testFile}`);
  cy.contains('Upload').click();
  cy.get('#fileList', { timeout: 10000 })
    .should('contain', testFile);
  cy.on('window:confirm', (text) => {
    expect(text.toLowerCase()).to.include('delete');
    return true;
  });
  cy.contains('Delete').click();
  cy.get('#fileList')
    .should('not.contain', testFile);
});
  });