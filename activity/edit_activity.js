import { Faker } from "@faker-js/faker";
describe('Testing Edit Activity',()=>{
    beforeEach(()=>{
    cy.login()
    })

it('Edit Activity', () => {
    cy.visit('master-data/activity')
   cy.get('.ri-pencil-line',{timeout:10000}).should('exist').first().click()

   cy.get('input').eq(1).clear().type('Dinner')
        cy.get('input').eq(2).clear().type('晚餐')
        cy.get('input').eq(3).click().clear().get('.v-list > :nth-child(4)').click()
        cy.get('input').eq(4).click().clear().get('.v-list > :nth-child(3)').click()
        cy.get('input').eq(5).click().clear().get('.v-list > :nth-child(3)').click()
        cy.get('input').eq(6).clear().type('Meeting')
        cy.get('input').eq(7).clear().type('https://g.co/kgs/sckkonu')
        cy.get('input').eq(8).clear().type('ohayouwalawe@gmail.com')
        cy.get('input').eq(9).clear().type('0987654321')
        cy.get('input[type="file"]').eq(0).invoke('removeAttr','hidden').selectFile('cypress/fixtures/vivian-hsu.jpg', {force: true}).get('button').contains(/crop/i).click()
        cy.get('button').contains(/save data/i).click()
cy.get('.v-data-table__tr', {timeout:7000})
        
});
})