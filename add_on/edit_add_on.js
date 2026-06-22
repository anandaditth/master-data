describe('Testing Edit Add On',()=>{
    beforeEach(()=>{
    cy.login()
    })
it('Edit Add On', () => {
     cy.visit('master-data/addon', {timeout: 10000})
   cy.get('.ri-pencil-line',{timeout:10000}).should('exist').first().click()
cy.get('.custom-modal__card input').eq(0).click({force:true})
cy.get('.v-list > :nth-child(2)').click();
   cy.get('.custom-modal__card input').eq(1).clear().type('Massage')
    cy.get('.custom-modal__card input').eq(2).clear().type('按摩')
    cy.get('.custom-modal__card input').eq(3).clear().type('1231345678')
    cy.get('.custom-modal__card input').eq(5).clear().type('3211')
   cy.get('.custom-modal__card button').contains(/edit add on/i).click()
   cy.get('.v-data-table__tr', {timeout:7000})
});
})