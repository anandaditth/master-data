import {faker} from "@faker-js/faker";
describe('Add Driver Contact',()=>{
    beforeEach(()=>{
        cy.login()
    })
    it('Add Driver Contact', () => {
        cy.visit('master-data/driver');
        cy.wait(1000)
        const driverMail = faker.internet.email()
        const driverName = faker.person.fullName() 
        const numberTelp = ()=> Cypress._.random(1000000,9999999)
        const driverNumberTelp = numberTelp()
        const dateExpired = ()=> Cypress._.random(1,28)
        const driverDateExpire = dateExpired()
        const driverSosialMediaName = faker.person.firstName()
        const numberPlat = ()=>Cypress._.random(0,9999)
        const driverNumberPlat = numberPlat()

        cy.contains(/add new driver/i).click()
        cy.get('input[type="file"]').eq(0).invoke('removeAttr', 'hidden')
      .selectFile("cypress/fixtures/ryan.jpeg", { force: true }).wait(1000)
      cy.contains(/crop/i).click()
      cy.get('.v-form input').eq(1).type(driverName)
      cy.get('.v-form input').eq(2).type(driverMail)
      cy.get('.v-form input').eq(3).type('Indonesia').get('.v-list > :nth-child(2)').eq(1).click({force:true})
      cy.get('.v-form input').eq(4).type(`0${driverNumberTelp}`)
      cy.get('.v-form input').eq(5).type(driverSosialMediaName +' line')
      cy.get('.v-form input').eq(6).type(driverSosialMediaName +' Mi')
      cy.get('.v-form input').eq(7).type(`DK ${driverNumberPlat} I`)
      cy.get('input[type="file"]').eq(1).invoke('removeAttr', 'hidden').selectFile("cypress/fixtures/ryan.jpeg",{force:true}).wait(1000)
      cy.get('.v-form input').eq(9).click().get('.dayContainer:visible').contains(driverDateExpire).click({forece:true}).wait(1000)
      cy.get('input[type="file"]').eq(2).invoke('removeAttr', 'hidden').selectFile("cypress/fixtures/ryan.jpeg",{force:true})
      cy.contains(/crop/i).click().wait(3000)
      cy.contains(/add driver/i).click()
     cy.contains(/Success create/i, {timeout:7000})
cy.get('.v-data-table__tr', {timeout:7000})
    });
})