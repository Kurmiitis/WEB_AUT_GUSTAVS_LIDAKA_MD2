import { BasePage } from "./basePage";

export class LoginPage extends BasePage{
    static get url() {
    return "/#/";
}

static get nameField(){
    return cy.get("#txt-username");
}

static get pswdField(){
    return cy.get("#txt-password");
}

static get loginBtn(){
    return cy.get("#btn-login");
}
}
