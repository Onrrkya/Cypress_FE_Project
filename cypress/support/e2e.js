// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands';
import "cypress-real-events";
import 'cypress-mochawesome-reporter/register';
const registerCypressGrep = require('@cypress/grep');
registerCypressGrep();

// Alternatively you can use CommonJS syntax:
// require('./commands')
Cypress.on('uncaught:exception', (err, runnable) => {
    // returning false here prevents Cypress from failing the test
    return false
})
let testResults = {
  totalTests: 0,
  passed: 0,
  failed: 0,
};

// Her testten sonra sonuçları güncelliyoruz
afterEach(function () {
  const state = this.currentTest?.state;

  if (state === 'passed') {
    testResults.passed++;
  } else if (state === 'failed') {
    testResults.failed++;
  }

  testResults.totalTests++;
});

// Tüm testler tamamlandıktan sonra sonuçları Microsoft Teams'e gönderiyoruz
// after(() => {
//   cy.log('Toplam Test Sonuçları:', testResults);
//   cy.sendToTeams(testResults.totalTests, testResults.passed, testResults.failed);
// });
