import { BasePage } from "./basePage";

export class ConfPage extends BasePage{
    static get url() {
    return "/#/";
}

static get facilityConf(){
    return cy.get("#facility");
}

static get hospitalConf(){
    return cy.get("#hospital_readmission");
}

static get medicaidConf(){
    return cy.get("#program");
}

static get dateConf(){
    return cy.get("#visit_date");
}

static get commentConf(){
    return cy.get("#comment");
}

static get returnBtn(){
    return cy.get("[class='btn btn-default']");
}
}