describe('Testing Edit Add On',()=>{
    beforeEach(()=>{
    cy.login()
    })
it('Edit Add On', () => {
     cy.visit('master-data/group', {timeout: 10000})
      const randomDate = ()=> Cypress._.random(1,4)
    const guestDate = randomDate()
   cy.get('.ri-pencil-line').should('exist').first().click()
   cy.get('input').eq(0).click({force:true}).get('.v-list > :nth-child(2)').click().wait(1000)
    cy.get('input').eq(1).clear().type('vivian hsu')
    cy.get('input').eq(2).click().get('.dayContainer').contains(`${guestDate}`).click()
    cy.get('input').eq(3).click().get('.v-list > :nth-child(2)').click()
    cy.get('textarea').eq(0).clear().type('Hello')


    cy.get('.v-card input').last().clear().type('ananda');
    cy.get('button').contains(/save data/i).click()
    cy.get('.v-data-table__tr', {timeout:7000})
})
})