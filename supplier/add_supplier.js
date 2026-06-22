import { faker, fakerID_ID as fakerId} from "@faker-js/faker";
import { fakerDinnerGEN } from "../../../custome_var/dinner_type/faker-dinner_type_gen";
import { fakerDressCode } from "../../../custome_var/dinner_type/dress_code/faker-dress_code";
describe('Testing add Supplier',()=>{
    beforeEach(()=>{
        cy.login()
    })
    it('Add Supplier', () => {
        fakerDinnerGEN(faker);
        fakerDressCode(faker)
        const supplierName = fakerId.person.fullName()
        const supplierNumberTelp = fakerId.phone.number()
        const supplierEmail = faker.internet.email()
        const supplierFoodType = fakerId.food.ethnicCategory() 
        const supplierDinnerType = faker.food.dinnerTypeGEN()   
        const supplierDressCode = faker.style.dressCode()
        const supplierAddress = faker.location.streetAddress(true)
        const supplierNote = `${supplierName}{enter}${supplierNumberTelp}{enter}${supplierEmail}{enter}${supplierFoodType}{enter}${supplierDinnerType}{enter}${supplierDressCode}{enter}${supplierAddress}`

    

        cy.visit('master-data/supplier')
        cy.contains(/add new supplier/i, {timeout:10000}).click()
        cy.get('.v-form input').eq(0).type(`${supplierName}`)
        cy.get('.v-form input').eq(1).type(`${supplierEmail}`)
        cy.get(".v-form input").eq(2).type('indonesia')
       cy.get('.v-list > :nth-child(2)').click({force:true});
        cy.get('.v-form input').eq(3).type(`${supplierNumberTelp}`)
        cy.get('.v-form input').eq(4).click()
        cy.get('.v-form input').eq(5).type(`${supplierFoodType}`)
        cy.get('.v-form input').eq(6).type(`${supplierDinnerType}`)
        cy.get('.v-form input').eq(7).type(`${supplierDressCode}`)
        cy.get('.v-form textarea').eq(0).type(`${supplierAddress}`)
        cy.get('.v-form textarea').eq(1).type(`${supplierNote}`)

        cy.contains(/create supplier/i).click()
        cy.contains(/Successfully add new suppliers/i, {timeout:7000})
        cy.get('.v-data-table__tr', {timeout:7000})
    });

})