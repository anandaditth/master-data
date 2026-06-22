describe('Testing Edit Hotel',()=>{
beforeEach(()=>{
cy.login()
})
    it('Edit Hotel', () => {
    cy.visit('master-data/hotel').wait(2000)
     cy.get('.ri-pencil-line',{timeout:10000}).first().click()


     cy.get("input").eq(1).clear().type("ananda");

    // //Input Name CN
    cy.get("input").eq(2).clear().type("ananda");

    // //Input Location
    cy.get(".v-input__control").eq(3).click();
    cy.get(".v-list-item").first().click();
    cy.wait(1000);

    // //Input Adress
    cy.get("input").eq(4).clear().type("Jl. Tukad Yeh Aya IX No.46, Renon, Denpasar Selatan, Kota Denpasar, Bali 80226");

    // //Input Maps Link
    cy.get("input").eq(5).clear().type("https://maps.app.goo.gl/njenfkjewn");

    // //Input Website
    cy.get("input").eq(6).clear().type("https://id.auoauo.net/");

    // //Input Email
    cy.get("input").eq(7).clear().type("info@timedoor.net");

    // //Input Phone
    cy.get("input").eq(8).clear().type("628113898004");

    //Input Photo 1
    cy.get('input[type="file"]')
      .selectFile("cypress/fixtures/ryan.jpeg", { force: true })
      .wait(1000);
    cy.contains(/crop/i).click()
    cy.get("img").eq(1).should("exist");
    //Input Photo 2
    cy.get('input[type="file"]')
      .selectFile("cypress/fixtures/location-bali.jpg", { force: true })
      .wait(1000);
    cy.contains(/crop/i).click()
    cy.get("img").eq(2).should("exist");
    //Input Photo 3
    cy.get('input[type="file"]')
      .selectFile("cypress/fixtures/vivian-hsu.jpg", { force: true })
      .wait(1000);
    cy.contains(/crop/i).click().get("img")
    cy.get("img").eq(3).should("exist");

    //Input Finish Form
    cy.get("button").contains(/Save data/i).click();
    cy.contains(/detail hotel/i, {timeout:7000})
});
})