import { faker, fakerID_ID } from "@faker-js/faker";

describe('Testing Add Guide',()=>{
beforeEach(()=>{
cy.login()
})
it('Add Guide Contact', () => {
const guideName = fakerID_ID.person.fullName()
const guideEmail = faker.internet.email()
const numberTelp = ()=> Cypress._.random(1000000,9999999)
const guideNumberTelp = numberTelp()
const guideSocialMedia = fakerID_ID.person.firstName()




    cy.visit('master-data/guide');
    cy.get('button').contains(/add new guide/i).click()
    cy.get('.v-form input[type="file"]').eq(0).invoke('removeAttr','hidden').selectFile('cypress/fixtures/vivian-hsu.jpg', {force: true}).get('button').contains(/crop/i).click().wait(1000)
    cy.get('.v-form input').eq(1).type(`${guideName}`)
    cy.get('.v-form input').eq(2).type(`${guideEmail}`)
   cy.get('.v-form input').eq(3).type('Indonesia').get('.v-list > :nth-child(2)').click({force:true})
      cy.get('.v-form input').eq(4).type(`0${guideNumberTelp}`)
      cy.get('.v-form input').eq(5).type(`${guideSocialMedia} Line`)
      cy.get('.v-form input').eq(6).type(`${guideSocialMedia} WeChat`)
    cy.get('.v-form input[type="file"]').eq(1).invoke('removeAttr','hidden').selectFile('cypress/fixtures/Wang Yixin.jpg', {force: true}).get('button')
    cy.get('.v-form input').eq(8).click()
    cy.get('.dayContainer').find('.flatpickr-day').contains(/^30$/).click({force:true});
    cy.get('.v-form input[type="file"]').eq(2).invoke('removeAttr','hidden').selectFile('cypress/fixtures/ryan.jpeg', {force: true}).get('button').contains(/crop/i).click()
    cy.contains(/upload success/i,{timeout:10000})
    cy.get('button').contains(/add guide/i).click()
    cy.contains(/Success create new Guide/i, {timeout:7000})
    cy.get('.v-data-table__tr', {timeout:7000})
});
}) 