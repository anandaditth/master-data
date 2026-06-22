import { faker } from "@faker-js/faker";
import { extendFakerWithTransport } from "../../../custome_var/transport/transport";
describe("Testing Add Transport ", () => {
    beforeEach(()=>{
    cy.login()
    })
  it("Add Transport", () => {
    extendFakerWithTransport(faker)
    const transport = faker.transport.data()
    cy.visit("/master-data/transport");
    cy.get('button').contains(/create new transport/i).click()

    cy.get('input').eq(0).type(`${transport.en}`)
    cy.get('input').eq(1).type(`${transport.cn}`)
    cy.get('input').eq(2).type(`${transport.note_en}`)
    cy.get('input').eq(3).type(`${transport.note_cn}`)
    cy.get('input').eq(4).type(`${transport.max}`)
    cy.get('input').eq(5).type(`${transport.seat}`)
    cy.get('input[type="file"]').invoke('removeAttr','hidden').eq(0).selectFile('cypress/fixtures/vivian-hsu.jpg', {force: true}).get('button').contains(/crop/i).click().wait(2000)
    cy.get('button').contains(/create transport/i).click()
    cy.contains(/Success create/i, {timeout:7000})
cy.get('.v-data-table__tr', {timeout:7000})

  });
});
