describe("Testing Dotel data", () => {
  beforeEach(()=>{
    cy.login()
  })
  it("Add Data Hotel data", () => {
    cy.visit("master-data/hotel-room");
    // loading
    cy.request('GET', 'dev-windys.tmdsite.my.id/api/hotel-rooms?','dev-windys.tmdsite.my.id/api/regions').then((response)=>{
      expect(response.status).to.eq(200);
    }).should('exist')
    cy.request('GET', 'dev-windys.tmdsite.my.id/api/regions').then((response)=>{
      expect(response.status).to.eq(200);
    }).should('exist')

    // click add
    cy.contains(/create hotel room/i).click();
    cy.request('GET', 'dev-windys.tmdsite.my.id/api/bed-types').then((response)=>{
      expect(response.status).to.eq(200);
    }).should('exist')

    //input chosee Hotel
    cy.get(".v-input__control").first().click();
    cy.get(".v-list-item").first().click();
    cy.wait(1000);

    //input
    cy.get("input").eq(3).type("12");
    cy.get("input").eq(4).type("123");

    // choose bed type
    cy.get(".v-field__input").eq(2).click();
    cy.get(".v-list-item").last().click();

    //input image
    cy.get('input[type="file"]')
      .selectFile("cypress/fixtures/ryan.jpeg", { force: true })
      .wait(1000);
    cy.contains(/crop/i).click().get("img").eq(1).should("not.exist");;
    cy.get("img").eq(1).should("exist");

    cy.get('input[type="file"]')
      .selectFile("cypress/fixtures/vivian-hsu.jpg", { force: true })
      .wait(1000);
      cy.contains(/crop/i).click().get("img").eq(2).should("not.exist");;
      cy.get("img").eq(2).should("exist");

    cy.get('input[type="file"]')
      .selectFile("cypress/fixtures/Wang Yixin.jpg", { force: true })
      .wait(1000);
    cy.contains(/crop/i).click().get("img").eq(3).should("not.exist");
    cy.get("img").eq(3).should("exist");

    // Input English
    cy.contains(/en english/i).click();
    cy.get("input").eq(6).type("today, I swear, Im not doing anything");
    cy.get(".tiptap").type("today, I swear, Im not doing anything");

    // Input China
    cy.contains(/CN China/i).click();
    cy.get("input").eq(7).type("今天我发誓，我什么都不做");
    cy.get(".is-empty").type("今天我发誓，我什么都不做");

    //click Create
    cy.get(".v-btn__content")
      .contains(/create hotel/i)
      .click();
cy.get('.v-data-table__tr', {timeout:7000})
    
  });
});
