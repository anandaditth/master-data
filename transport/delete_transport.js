describe('Delete Transport',()=>{
    beforeEach(()=>{
    cy.login()
    })
    it('Testing Delete Transport', () => {
        cy.visit('master-data/transport');
        cy.get('.ri-delete-bin-5-line',{timeout:10000}).eq(0).click()
    cy.get('button').contains(/confirm/i).click()
    //Delete All
    // cy.get('.v-card',{timeout:10000}).find('.v-data-table__tr').each(($el) =>{
        //     const tableTr = $el.find('.v-data-table__td').text()
        //     cy.get($el).find('button').last().click().get('button').contains(/confirm/i).click()
        // });
        //Delete by Text
    //     cy.get('.v-card').find('.v-data-table__tr').each(($el, index, $list)=>{
    //         const tableTr=$el.find('.v-data-table__td').text()
    //         if (tableTr.includes('Dinner')) {
    //             // cy.get($el).find('button').last().click({force:true}).get('button').contains(/confirm/i).click()
    //             cy.wrap($el).find('button').last().click({force:true}).get('button').contains(/confirm/i).click()
    //         }
        
    // });  
    cy.get('.v-data-table__tr', {timeout:7000})
    });

})