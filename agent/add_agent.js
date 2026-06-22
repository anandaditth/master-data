import { faker, fakerEN_GB, fakerID_ID } from "@faker-js/faker";

describe("Testing Add Agent", () => {
  beforeEach(() => {
    cy.login();
  });
  it("add Agent", () => {
    const totalAgent = 1;
    cy.visit("master-data/agent");
    for (let addAgent = 0; addAgent < totalAgent; addAgent++) {
      const codeAgent = () => Cypress._.random(0, 1e6);
      const id = codeAgent();
      const agentName = faker.name.fullName();
      const agentEmail = faker.internet.email();
      const agentAddress = fakerEN_GB.location.country();
      const numbertelp = fakerID_ID.phone.number();
      const agentNumbertelp = numbertelp.replace('+','').replace(/\D/g,'')
      

      //start Form
      cy.get("button")
        .contains(/add new agent/i)
        .click();

      //input Name
      cy.get("input").eq(2).type(`${agentName}`);
      //input Code Agent
      cy.get("input").eq(3).type(`${id}`);
      //input Email
      cy.get("input").eq(4).type(`${agentEmail}`);
      //input New Password
      cy.get('input').eq(5).type('indonesia').then(($contry)=>{
        cy.get('.v-list-item:nth-child(2)').click()
      })
      cy.get("input").eq(6).type(`${agentNumbertelp}`);
      cy.get("input").eq(7).type("password");
      cy.get("input").eq(8).type("password");
      //input Address
      cy.get("textarea").type(`${agentAddress}`);
      //Click Check Box
      cy.get('input[type="checkbox"]').eq(0).check();
      cy.get('input[type="checkbox"]').eq(1).check();
      //Finish Form
      cy.get("button")
        .contains(/create agent/i)
        .click();

      cy.contains(/Success create new agent/i, { timeout: 7000 });
      cy.get(".v-data-table__tr", { timeout: 7000 });
      // }
    }
  });
});
