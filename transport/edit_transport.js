describe('Testing Edit Group List',()=>{
  beforeEach(()=>{
  cy.login()
  })
it('Edit Group List', () => {
  
     cy.visit('master-data/transport')
   cy.get('.ri-pencil-line',{timeout:10000}).should('exist').first().click()

   cy.get('input').eq(1).clear().type('Ananda')
    cy.get('input').eq(2).clear().type('Aan')
    cy.get('input').eq(3).clear().type('Koper')
    cy.get('input').eq(4).clear().type('手提箱')
    cy.get('input').eq(5).clear().type('6')
    cy.get('input').eq(6).clear().type('2+2+2')
    cy.get('input[type="file"]').invoke('removeAttr','hidden').eq(0).selectFile('cypress/fixtures/ryan.jpeg', {force: true}).get('button').contains(/crop/i).click().wait(2000)
    cy.get('button').contains(/Save data/i).click()
    cy.contains(/detail transport/i, {timeout:7000})
});
})