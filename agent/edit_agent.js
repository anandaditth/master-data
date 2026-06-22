import { faker , fakerEN_GB } from "@faker-js/faker";
describe('Testing Edit Agent',()=>{
    beforeEach(()=>{
    cy.login()
    })
it('Edit agent', () => {
    cy.visit('/master-data/agent').wait(2000)
   
    const codeAgent = ()=> Cypress._.random(0,1e6)
        const id =codeAgent()
        
        const agentName = faker.name.fullName();
        const agentEmail = faker.internet.email();
        const agentAddress = fakerEN_GB.location.country();
        

cy.wait(2000);

        //start Form
 cy.get('.ri-pencil-line',{timeout:10000}).first().click()
        //input Name
        cy.get('input').eq(2).clear().type(`${agentName}`);
        //input Code Agent
        cy.get('input').eq(3).clear().type(`${id}`);
        //input Email
        cy.get('input').eq(4).clear().type(`${agentEmail}`);
        //input New Password
        cy.get('input').eq(5).clear().type('2342dsdss');
        //input Address
        cy.get('textarea').clear().type(`${agentAddress}`);
        //Click Check Box
        cy.get('input[type="checkbox"]').eq(0).check()
        cy.get('input[type="checkbox"]').eq(1).check()
        //Finish Form
        cy.get('button').contains(/save data/i).click()
        cy.get('.v-data-table__tr', {timeout:7000})
});
})