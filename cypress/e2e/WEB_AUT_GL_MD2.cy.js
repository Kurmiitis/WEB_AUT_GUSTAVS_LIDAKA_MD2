import { ConfPage } from "../pageObjects/confPage";
import { DataPage } from "../pageObjects/dataPage";
import { HistoryPage } from "../pageObjects/historyPage";
import { HomePage } from "../pageObjects/homePage"
import { LoginPage } from "../pageObjects/loginPage";

describe('Testing automation MD2 -Gustavs Līdaka', () => {
  it('Make Appointment', () => {
    cy.visit('https://katalon-demo-cura.herokuapp.com')

    //Appointment btn
    HomePage.appBtn.click();

    //login
    LoginPage.nameField.type("John Doe");
    LoginPage.pswdField.type("ThisIsNotAPassword");
    LoginPage.loginBtn.click();

    // Data input
    DataPage.combo.select(2);
    DataPage.hospitalCheck.click();
    DataPage.medicaidCheck.click();
    DataPage.dateBtn.click();
    DataPage.dateTable.contains("30").click();
    DataPage.comment.type("CURA Healthcare Service");
    DataPage.bookBtn.click();

    // Validation
    ConfPage.facilityConf.should("contain.text","Seoul CURA Healthcare Center");
    ConfPage.hospitalConf.should("contain.text","Yes");
    ConfPage.medicaidConf.should("contain.text","Medicaid");
    ConfPage.dateConf.should("contain.text","30");
    ConfPage.commentConf.should("contain.text","CURA Healthcare Service");
    ConfPage.returnBtn.click();
  })



  it('Appointment history', () => {
    cy.visit('https://katalon-demo-cura.herokuapp.com')
    //Appointment btn
    HomePage.appBtn.click();

    //login
    LoginPage.nameField.type("John Doe");
    LoginPage.pswdField.type("ThisIsNotAPassword");
    LoginPage.loginBtn.click();

    // navbar/history
    DataPage.navbarBtn.click();
    DataPage.navbarCheck.should('be.visible');
    DataPage.navbarCheck.contains("History").click();

    //no appointment validation
    HistoryPage.appCheck.should('contain.text',"No appointment.");
  });
})