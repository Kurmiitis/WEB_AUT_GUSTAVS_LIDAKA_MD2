import { BasePage } from "./basePage";

export class HistoryPage extends BasePage{
    static get url() {
    return "/#/";
}

static get appCheck(){
    return cy.get("[class='col-sm-12 text-center']");
}
}