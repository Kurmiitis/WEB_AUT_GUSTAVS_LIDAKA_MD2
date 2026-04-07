import { BasePage } from "./basePage";

export class DataPage extends BasePage{
    static get url() {
    return "/#/";
}

static get combo(){
    return cy.get("#combo_facility");
}

static get hospitalCheck(){
    return cy.get("#chk_hospotal_readmission");
}

static get medicaidCheck(){
    return cy.get("#radio_program_medicaid");
}

static get dateBtn(){
    return cy.get("#txt_visit_date");
}

static get dateTable(){
    return cy.get(".day")
}

static get comment(){
    return cy.get("#txt_comment");
}

static get bookBtn(){
    return cy.get("#btn-book-appointment");
}

static get navbarBtn(){
    return cy.get("#menu-toggle");
}

static get navbarCheck(){
    return cy.get("#sidebar-wrapper");
}

}