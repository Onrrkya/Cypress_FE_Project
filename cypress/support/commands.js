import methods from "../pages/Methods";
import basketsLocators from "../fixtures/e2eLocators";
import 'cypress-iframe';
import 'cypress-file-upload';
//Gerekli modülü dahil ediyoruz
const axios = require('axios');

// Teams Webhook URL'si
//const webhookUrl = '';

// "sendToTeams" isimli Cypress command'ini tanımlıyoruz
Cypress.Commands.add('sendToTeams', (totalTests, passedTests, failedTests) => {
    // Teams'e gönderilecek mesaj formatı
    const message = {
        text: `Cypress Test Raporu:\n\n` +
              `Toplam Test: ${totalTests}\n` +
              `Başarılı Testler: ${passedTests}\n` +
              `Başarısız Testler: ${failedTests}`
    };

    // HTTP POST isteği ile Webhook URL'sine mesajı gönderiyoruz
    cy.request({
        method: 'POST',
        url: webhookUrl,
        body: message,
        headers: {
            'Content-Type': 'application/json',
        },
    }).then((response) => {
        // Webhook'a başarıyla ulaşıldığını doğruluyoruz
        expect(response.status).to.eq(200);
        cy.log('Teams Webhook mesajı başarıyla gönderildi.');
    });
});