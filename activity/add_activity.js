import { faker } from "@faker-js/faker";
import { dummyActivityData } from "../../../custome_var/activity/activity";
describe('Testing Add Activity',()=>{
    beforeEach(()=>{
        cy.login()
    })
    it('Add Activity', () => {
        cy.visit('/master-data/activity');
        const amountactivity = 10
        for (let addActivity = 0; addActivity < amountactivity; addActivity++) {
    dummyActivityData(faker)
    const activityData = faker.activity.data();
    const activityEmail = faker.internet.email()
    
    
        
        cy.contains(/create new activity/i, {timeout: 10000}).click().wait(1000)
        cy.get('input').eq(0).type(`${activityData.name_en}`)
        cy.get('input').eq(1).type(`${activityData.name_cn}`)
        cy.get('input').eq(2).click().get('.v-list > :nth-child(2)').click()
        cy.get('input').eq(3).click().get('.v-list > :nth-child(2)').click()
        cy.get('input').eq(4).click().get('.v-list > :nth-child(2)').click()
        cy.get('input').eq(5).type(`${activityData.activity_address}`)
        cy.get('input').eq(6).type(`${activityData.maps_link}`)
        cy.get('input').eq(7).type(`${activityEmail}`)
        cy.get('input').eq(8).type('Indonesia').get('.v-list > :nth-child(2)').click()
        cy.get('input').eq(9).type('0987654321')
        cy.get('input[type="file"]').eq(0).invoke('removeAttr','hidden').selectFile('cypress/fixtures/vivian-hsu.jpg', {force: true}).get('button').contains(/crop/i).click()
        cy.get('button').contains(/create activity/i).click()
        cy.contains(/Success create new activity/i, {timeout:10000})
        cy.get('.v-data-table__tr', {timeout:7000}) 
        
}

    });
})
