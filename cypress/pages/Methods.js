import e2eLocators from "../fixtures/e2eLocators";

require('cypress-xpath');
import "cypress-real-events";

class Methods {

    visit(url = "/") {
        cy.visit(url);
    }

    findElement(locator) {
        const element = locator.startsWith("/") || locator.startsWith('(') ? cy.xpath(locator) : cy.get(locator);
        element.invoke('attr', 'style', 'border: 2px solid red; box-shadow: 0px 0px 10px 5px rgba(255, 0, 0, 0.5);');
        return element;
    }

    checkJobsListIsNotEmpty() {
        cy.get('#jobs-list')
          .find('.position-list-item')
          .should('have.length.greaterThan', 0);
    } 
    
    clickViewRoleAndAssertRedirect(locator) {
        this.findElement(locator)
          .should('have.attr', 'href')
          .then((href) => {
              expect(href).to.include('jobs.lever.co/insiderone');
    
              this.findElement(locator)
                .invoke('removeAttr', 'target')
                .click({ force: true });
    
              cy.url({ timeout: 20000 })
                .should('include', 'jobs.lever.co/insiderone');
          });
    }

    stopPageLoading() {
        cy.wait(300);
        cy.window().then((win) => {
            win.stop();
        });
    }

    clickButton(locators, afterWait = 0, first = false) {
        return first ? this.findElement(locators).first().click({force: true}).wait(afterWait) : this.findElement(locators).click({force: true}).wait(afterWait);
    }

    clickText(text) {
        cy.contains(text).click({force: true});
    }

    realClickElement(locator) {
        this.findElement(locator).realClick({});
    }

    checkTextIsVisible(text, visibility = true) {
        cy.contains('body', text).should(visibility ? 'be.visible' : 'not.exist');
    }

    shouldHaveText(locators, text) {
        return cy.xpath(locators).should('have.text', text)
    }

    shouldContainText(locators, text) {
        return cy.xpath(locators).should('contain.text', text)
    }

    checkElementText(locator, text) {
        this.wait(500)
        return cy.xpath(locator).should('contain', text)
    }

    shouldHaveNotText(locators, text) {
        return cy.xpath(locators).should('not.have.text', text)
    }

    shouldHaveNotVisible(locators) {
        return this.findElement(locators).should('not.have.visible')
    }

    shouldHaveVisible(locators) {
        return this.findElement(locators).should('have.visible')
    }

    shouldHaveExist(locators) {
        return this.findElement(locators).should('exist')
    }

    shouldHaveNotExist(locators) {
        this.wait(1000)
        return this.findElement(locators).should('not.exist')
    }

    shouldHaveContain(locators, text) {
        return cy.xpath(locators).contains(text)
    }

    shouldHaveNotContain(locators, text) {
        return cy.xpath(locators).should('not.contain.text', text)
    }

    selectDropDown(locators, text) {
        cy.get(locators).select(text).invoke('show')
        return this
    }

    wait(time) {
        return cy.wait(time)
    }

    shouldUrl(url) {
        return cy.url().should('include', url);
    }

}

export default new Methods();

