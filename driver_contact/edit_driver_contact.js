import { faker } from "@faker-js/faker";
describe('Testing Edit driver Contact',()=>{
beforeEach(()=>{
cy.login()
})
it('Edit Driver Contact', () => {

    const driverMail = faker.internet.email()
        const driverName = faker.person.fullName() 
        const numberTelp = ()=> Cypress._.random(1000000,9999999)
        const driverNumberTelp = numberTelp()
        const dateExpired = ()=> Cypress._.random(1,28)
        const driverDateExpire = dateExpired()
        const driverSosialMediaName = faker.person.firstName()
        const numberPlat = ()=>Cypress._.random(0,9999)
        const driverNumberPlat = numberPlat()
    cy.visit('/master-data/driver').wait(1000)
    cy.get('.ri-pencil-line',{timeout:10000}).first().click()
     cy.get('input[type="file"]').eq(0).invoke('removeAttr', 'hidden')
      .selectFile("cypress/fixtures/ryan.jpeg", { force: true }).wait(1000)
      cy.contains(/crop/i).click().wait(1200)
      cy.get('.v-form input').eq(1).clear().type(`${driverName}`)
      cy.get('.v-form input').eq(2).clear().type(`${driverMail}`)
      cy.get('.v-form input').eq(3).clear().type(`0${driverNumberTelp}`)
      cy.get('.v-form input').eq(4).clear().type(`${driverSosialMediaName} Line`)
      cy.get('.v-form input').eq(5).clear().type(`${driverSosialMediaName} Mi`)
      cy.get('.v-form input').eq(6).clear().type(`DK ${driverNumberPlat} I`)
      cy.get('input[type="file"]').eq(1).invoke('removeAttr', 'hidden').selectFile("cypress/fixtures/ryan.jpeg",{force:true}).wait(1000)
      cy.get('.v-form input').eq(8).click().get('.dayContainer:visible').contains(driverDateExpire).click({forece:true}).wait(1000)
      cy.get('input[type="file"]').eq(2).invoke('removeAttr', 'hidden').selectFile("cypress/fixtures/ryan.jpeg",{force:true})
      cy.contains(/crop/i).click().wait(3000)


      cy.contains(/save data/i).click()
      cy.get('.v-data-table__tr', {timeout:7000})
});
})