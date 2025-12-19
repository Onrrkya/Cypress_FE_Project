import methods from "../pages/Methods"
import e2eLocators from "../fixtures/e2eLocators";
import "cypress-real-events";
import { it } from "mocha";


Cypress.on('uncaught:exception', (err, runnable) => {
    return false
})
describe("FE Project", () => {
    it('1- InsiderOne home page opens and main blocks are loaded', () => {
        methods.visit();
        methods.shouldUrl("https://insiderone.com/");
        methods.shouldHaveExist(e2eLocators.homePage.cookieInfoBar);
        methods.wait(1000);
        methods.realClickElement(e2eLocators.homePage.cookieAcceptButton);
        methods.shouldHaveNotVisible(e2eLocators.homePage.cookieInfoBar);
        methods.shouldHaveVisible(e2eLocators.homePage.headerNavigation);
        methods.shouldHaveVisible(e2eLocators.homePage.mainLayout);
        methods.shouldHaveVisible(e2eLocators.homePage.footerDefault);
        methods.shouldHaveVisible(e2eLocators.homePage.heroTitle);
        methods.shouldHaveExist(e2eLocators.homePage.headerTop);
        methods.shouldHaveVisible(e2eLocators.homePage.headerTop);
    });

    it('2- InsiderOne careers page opens and QA jobs are listed', () => {
        methods.visit("careers/quality-assurance");
        methods.shouldHaveExist(e2eLocators.homePage.cookieInfoBar);
        methods.wait(1000);
        methods.realClickElement(e2eLocators.homePage.cookieAcceptButton);
        methods.shouldHaveNotVisible(e2eLocators.homePage.cookieInfoBar);
        methods.clickButton(e2eLocators.careersPage.seeAllQAJobsButton);
        methods.checkTextIsVisible("Browse Open Positions", true);
        methods.wait(1000);
        methods.realClickElement(e2eLocators.homePage.cookieAcceptButton);
        methods.shouldHaveNotVisible(e2eLocators.homePage.cookieInfoBar);
        methods.selectDropDown(e2eLocators.careersPage.locationDropBox, "Istanbul, Turkiye");
        methods.selectDropDown(e2eLocators.careersPage.departmentDropBox, "Quality Assurance");
        methods.checkJobsListIsNotEmpty();
    });

    it('3- QA job filters return correct results', () => {
        methods.visit("careers/quality-assurance");
        methods.shouldHaveExist(e2eLocators.homePage.cookieInfoBar);
        methods.wait(1000);
        methods.realClickElement(e2eLocators.homePage.cookieAcceptButton);
        methods.shouldHaveNotVisible(e2eLocators.homePage.cookieInfoBar);
        methods.clickButton(e2eLocators.careersPage.seeAllQAJobsButton);
        methods.wait(1000);
        methods.realClickElement(e2eLocators.homePage.cookieAcceptButton);
        methods.shouldHaveNotVisible(e2eLocators.homePage.cookieInfoBar);
        methods.checkTextIsVisible("Browse Open Positions", true);
        methods.wait(7000);
        methods.selectDropDown(e2eLocators.careersPage.locationDropBox, "Istanbul, Turkiye");
        methods.shouldContainText(e2eLocators.careersPage.firstJobCardTitle, "Quality Assurance");
        methods.shouldContainText(e2eLocators.careersPage.firstJobCardDepartment, "Quality Assurance");
        methods.shouldContainText(e2eLocators.careersPage.firstJobCardLocation, "Istanbul, Turkiye");
    });

    it('4- View Role redirects to job application page', () => {
        methods.visit("careers/quality-assurance");
        methods.shouldHaveExist(e2eLocators.homePage.cookieInfoBar);
        methods.wait(1000);
        methods.realClickElement(e2eLocators.homePage.cookieAcceptButton);
        methods.shouldHaveNotVisible(e2eLocators.homePage.cookieInfoBar);
        methods.clickButton(e2eLocators.careersPage.seeAllQAJobsButton);
        methods.wait(1000);
        methods.realClickElement(e2eLocators.homePage.cookieAcceptButton);
        methods.shouldHaveNotVisible(e2eLocators.homePage.cookieInfoBar);
        methods.checkTextIsVisible("Browse Open Positions", true);
        methods.wait(7000);
        methods.selectDropDown(e2eLocators.careersPage.locationDropBox, "Istanbul, Turkiye");
        methods.clickViewRoleAndAssertRedirect(e2eLocators.careersPage.firstJobCardViewRoleButton);
        methods.shouldHaveExist(e2eLocators.jobApplicationPage.topApplyButton)
    });

});