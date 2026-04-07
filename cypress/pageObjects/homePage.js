import { BasePage } from "./basePage";

export class HomePage extends BasePage {
    static get url() {
    return "/#/";
}

static get appBtn(){
    return cy.get("#btn-make-appointment");
}


}