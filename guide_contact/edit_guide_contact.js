describe('Testing Edit Guide Contact',()=>{

    beforeEach(()=>{
    cy.login()
    })
    it('Edit Guide Contact', () => {
    cy.visit('master-data/guide').wait(1000)
    cy.get('.ri-pencil-line',{timeout:10000}).first().click()
    cy.get('.v-form input[type="file"]').eq(0).invoke('removeAttr','hidden').selectFile('cypress/fixtures/vivian-hsu.jpg', {force: true}).get('button').contains(/crop/i).click().wait(1000)
    cy.get('.v-form input').eq(1).clear().type('Ananda')
    cy.get('.v-form input').eq(2).clear().type('nosipo6332@ofular.com')
    cy.get('.v-form input').eq(3).clear().type('0987654321')
    cy.get('.v-form input').eq(4).clear().type('Hello Line')
    cy.get('.v-form input').eq(5).clear().type('Hello Mi')
    cy.get('.v-form input[type="file"]').eq(1).invoke('removeAttr','hidden').selectFile('cypress/fixtures/Wang Yixin.jpg', {force: true}).get('button')
    cy.get('.v-form input').eq(7).click().get('.dayContainer').contains('4').click()
    cy.get('.v-form input[type="file"]').eq(2).invoke('removeAttr','hidden').selectFile('cypress/fixtures/ryan.jpeg', {force: true}).get('button').contains(/crop/i).click()
    cy.contains(/upload success/i,{timeout:10000})
    cy.get('button').contains(/save data/i).click()
cy.get('.v-data-table__tr', {timeout:7000})
    });
})