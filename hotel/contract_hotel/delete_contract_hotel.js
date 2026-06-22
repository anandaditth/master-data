describe('Testing Add Contract Hotel',()=>{
    beforeEach(()=>{
    cy.login()
    })
it('Add Contract Hotel', () => {
    cy.visit('master-data/hotel');
    
    cy.get('.v-data-table__tr',{timeout:20000}).eq(0).then(($el)=>{
        cy.get($el).find('.ri-eye-line').first().click()
        for (let index = 0; index < 0; index++) {
            cy.get('.v-row > :nth-child(2)').find('.ri-delete-bin-line').first().click()
            cy.get('button').contains(/confirm/i).click()
            cy.get('.v-data-table__tr', {timeout:7000})
        }
        })
    
    });

})