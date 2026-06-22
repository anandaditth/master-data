import {faker} from '@faker-js/faker';

describe('Testing Add Group List',()=>{
    beforeEach(()=>{
    cy.login()
    })
it('Add Group List', () => {
    const addGuest = 6
    
    cy.visit('/master-data/group');
    
    cy.get('button',{timeout:60000}).contains(/create group/i).click()
for (let index = 1; index <= addGuest  ; index++) {
    
    const guestName = faker.person.fullName()
    const randomDate = ()=> Cypress._.random(1,4)
    const yearGuest = faker.date.past().getFullYear()
    const monthGuest = faker.date.month().slice(0,3)
    const dayGuest = faker.number.int({min: 1, max: 28})
    const randomTitle = ()=> Cypress._.random(2,3)
    const guestTitle = randomTitle()
    
    cy.get(`.v-col-sm-9 > :nth-child(${index})`).then(($el)=>{
    cy.get($el).find('input').eq(0).click({force:true}).get(`.v-list > :nth-child(${guestTitle})`).click().wait(1000)
    cy.wrap($el).find('input').eq(1).type(`${guestName}`)
    cy.get($el).find('input').eq(2).click().get('.v-list > :nth-child(2)').click()
    cy.get($el).find('input').eq(3).click()
    cy.get('.dp__overlay_container').contains(`${yearGuest}`).click()
        cy.get('.dp__overlay_container').contains(`${monthGuest}`).click()
         cy.get('.dp__calendar').contains(`${dayGuest}`).click()
         cy.get('.dp__action_buttons').find('button').click()

    cy.get($el).find('input').eq(4).click({force: true} ).get('.v-list > :nth-child(2)').click({force: true} )
    cy.get($el).find('input').eq(5).type('Hello')
    if (index<addGuest) {
        cy.get('button').contains(/add more guest/i).click()
    }
        
    
    })
}
    cy.get('.v-card input').last().type('ananda');
    cy.get('button').contains(/create group/i).click()
    cy.contains(/Success create new group/i, {timeout:7000})
    cy.get('.v-data-table__tr', {timeout:7000})
});
})