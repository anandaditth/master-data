import { faker } from "@faker-js/faker";
import { dummyAddonData } from "../../../custome_var/add_on/add_on";

describe("Testing Add Add On", () => {
  beforeEach(() => {
    cy.login();
  });
  it("add Add On", () => {
    cy.visit("master-data/addon");
    dummyAddonData(faker);
    const dataAddon = faker.addon.data();

    cy.get("button", { timeout: 7000 })
      .contains(/Create add on/i).find
      .click();
    cy.get(".custom-modal__card input").eq(0).click({ force: true });
    cy.get(".v-list > :nth-child(2)").click();
    cy.get(".custom-modal__card input").eq(1).type(`${dataAddon.item_name_en}`);
    cy.get(".custom-modal__card input").eq(2).type(`${dataAddon.item_name_cn}`);
    cy.get(".custom-modal__card input").eq(3).type(`${dataAddon.base_price}`);
    cy.get(".custom-modal__card input").eq(5).type(`${dataAddon.profit}`);
    cy.get(".custom-modal__card button")
      .contains(/create add on/i)
      .click();
    cy.contains(/sucessfully add new add on/i, { timeout: 7000 });
    cy.get(".v-data-table__tr", { timeout: 7000 });
  });
});
