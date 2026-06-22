import { faker, fakerID_ID } from "@faker-js/faker";
import { extendFakerWithHotel } from "../../../custome_var/hotel/faker-hotel";


describe("Testing Add Hotel", () => {
  beforeEach(() => {
    cy.login();
  });
  it("Testing add", () => {
    const numberTelp = ()=> Cypress._.random(1000000,9999999)
    const hotelNumberTelp = numberTelp()
    extendFakerWithHotel(faker)
    const hotel = faker.hotel.randomHotel()
    cy.visit("/master-data/hotel");

    cy.get('button').contains(/create New Hotel/i).click();

    //Input Name EN
    cy.get("input").eq(0).type(`${hotel.name_en}`);

    //Input Name CN
    cy.get("input").eq(1).type(`${hotel.name_cn}`);

    //Input Location
    cy.get("input").eq(2).click({force:true});
    cy.get(".v-list-item").first().click();

    //Input Adress
    cy.get("input")
      .eq(3)
      .type(`${hotel.address}`);

    //Input Maps Link
    cy.get("input").eq(4).type(`${hotel.map_link}`);

    //Input Website
    cy.get("input").eq(5).type(`${hotel.website}`);

    //Input Email
    cy.get("input").eq(6).type(`${hotel.email}`);

    //Input Phone

    cy.get("input").eq(7).type('indonesia')
       cy.get('.v-list > :nth-child(2)').click({force:true});
    cy.get("input").eq(8).type(`${hotelNumberTelp}`);

    //Input Photo 1
    cy.get('input[type="file"]')
      .selectFile("cypress/fixtures/ryan.jpeg", { force: true })
    cy.contains(/crop/i,{timeout:10000}).click().get("img").eq(1)
    
    //Input Photo 2
    cy.get('input[type="file"]')
      .selectFile("cypress/fixtures/location-bali.jpg", { force: true })
    cy.contains(/crop/i,{timeout:10000}).click().get("img").eq(2)
    
    //Input Photo 3
    cy.get('input[type="file"]')
      .selectFile("cypress/fixtures/vivian-hsu.jpg", { force: true })
    cy.contains(/crop/i,{timeout:10000}).click().get("img").eq(3)
    

    //Input Finish Form
    cy.get("button").contains(/create hotel/i).click();
    cy.contains(/Success create/i, {timeout:7000})
      cy.get('.v-data-table__tr', {timeout:7000})
  });
});
