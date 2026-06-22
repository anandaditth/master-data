describe('Testing Edit Supplier',()=>{
beforeEach(()=>{
cy.login()
})
it('', () => {
  cy.visit('master-data/supplier')
   cy.get('.ri-pencil-line',{timeout:10000}).should('exist').first().click()
  cy.get('.v-form input').eq(0).clear().type('Ananda')
        cy.get('.v-form input').eq(1).clear().type('0987654321')
        cy.get('.v-form input').eq(2).clear().type('kifile4459@neuraxo.com')
        cy.get('.v-form input').eq(3).click()
        cy.get('.v-form input').eq(4).clear().type('Fiber-rich foods')
        cy.get('.v-form input').eq(5).clear().type('Formal Dinner')
        cy.get('.v-form input').eq(6).clear().type('White Tie')
        cy.get('.v-form textarea').eq(0).clear().type('Jl. Tukad Yeh Aya 1 no 4, Renon, Denpasar Selatan, Kota Denpasar, Bali 80226')
        cy.get('.v-form textarea').eq(1).clear().type("Harap datang tepat waktu Konfirmasi kehadiran sebelum 29 Mei 2025 Tidak diperkenankan membawa anak-anak Parkir tersedia di area belakang restoran")

        cy.contains(/save data/i).click()
        cy.get('.v-data-table__tr', {timeout:7000})
});
})