import { faker } from "@faker-js/faker";
describe('Testing Add Contract Hotel',()=>{
    beforeEach(()=>{
    cy.login()
    })
it('Add Contract Hotel', () => {
    const namaContact = faker.person.fullName()
    cy.visit('master-data/hotel');
    cy.get('.v-data-table__tr',{timeout:20000}).eq(0).then(($el)=>{
        const nameHotel = $el.find('.text-contrast').text()
        const firstNameHotel = nameHotel.replace(/\s*\(.*?\)/,'')
        cy.get($el).find('.ri-eye-line').first().click()
        cy.get('button').contains(/add new contract/i).first().click()
        cy.log(`${firstNameHotel}`)
        cy.get('.header__title',{timeout:20000}).contains(`${firstNameHotel}`)

        cy.get('input',{timeout:20000}).eq(0).type(`${namaContact}`)
        cy.get('input').eq(1).click()
        cy.get('.dayContainer').eq(0).contains(/^4$/).click()
        cy.get('.dayContainer').eq(0).contains(/^10$/).click()
        cy.get('input').eq(2).click()
        cy.get('.dayContainer').eq(1).contains(/^4$/).click()
        cy.get('.dayContainer').eq(1).contains(/^14$/).click()
         
        cy.get('button').contains(/next step/i).click()

        cy.get('button',{timeout:20000}).contains(/add item/i, {timeout:10000}).click()
        cy.get('.v-form').then(($form)=>{
            cy.get($form).find('input').eq(0).click()
            cy.get('.v-list-item:nth-child(2)').click();
            cy.get($form).find('input').eq(1).click()
            cy.get('.dayContainer').its('length').then((jumlah)=>{
                cy.log(jumlah)
            })
            cy.get('.dayContainer').contains(/^4$/).click({force:true})
            cy.get('.dayContainer').contains(/^14$/).click({force:true})
            cy.get($form).find('input').eq(2).type('200')
            cy.get($form).find('input').eq(4).type('300')
            cy.get($form).find('button').contains(/Add item/i).click()
        })
        cy.get('button').contains(/next step/i).click()
        
        cy.get('button',{timeout:20000}).contains(/add item/i, {timeout:10000}).click()
        cy.get('.v-form').then(($form)=>{
            cy.get($form).find('input').eq(0).type('Break Fast')
            cy.get($form).find('input').eq(1).type('早餐')
            cy.get($form).find('input').eq(2).click()
            cy.get('.dayContainer').its('length').then((jumlah)=>{
                cy.log(jumlah)
            })
            cy.get('.dayContainer').contains(/^4$/).click({force:true})
            cy.get('.dayContainer').contains(/^14$/).click({force:true})
            cy.get($form).find('input').eq(3).type('200')
            cy.get($form).find('input').eq(5).type('300')
            cy.get($form).find('button').contains(/Add item/i).click()
        })
        cy.get('button').contains(/next step/i).click()
        
        cy.get('.tiptap',{timeout:20000}).eq(0).type('Additional Info:Rates include taxes and service charges. Special requests are subject to availability and may incur additional charges. Please inform the property of your expected arrival time in advance.')
        cy.get('.v-form ').contains(/CN China/i).click()
        cy.get('.tiptap').eq(1).type('附加信息 (Additional Info) 会议室需提前预约。快速洗衣服务需额外付费。早餐供应时间为每天早上6:00至10:00。')
        cy.get('input').eq(0).type('Break Fast')
        cy.get('input').eq(1).type('早餐')
        cy.get('button').contains(/add additional/i).click()
        cy.get('input').eq(2).type('Break Fast')
        cy.get('input').eq(3).type('早餐')

        cy.get('button').contains(/next step/i).click()
        cy.get('button',{timeout:20000}).contains(/create and activated/i).click()
        cy.get('.header__title').contains(/detail hotel/i)


    })
});
})