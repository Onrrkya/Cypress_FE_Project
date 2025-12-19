const { defineConfig } = require("cypress");

module.exports = defineConfig({
  reporter: 'cypress-mochawesome-reporter',
  redirectionLimit: 1000,
  experimentalModifyObstructiveThirdPartyCode: false,
  experimentalSourceRewriting: true,

  e2e: {
    experimentalMemoryManagement: true,
    numTestsKeptInMemory: 0,
    retries: {
      runMode: 1, 
      openMode: 0, 
    },
    setupNodeEvents(on, config) {
      require('@cypress/grep/src/plugin')(config);
      
      config.baseUrl = config.env.baseUrl;

      on("before:browser:launch", (browser = {}, launchOptions) => {
        if (browser.name === "chrome") {
          launchOptions.args.push("--clear-storage-data");
          return launchOptions;
        }
      })
      require('cypress-mochawesome-reporter/plugin')(on);
      clearLocalStorage: true;
      clearCookies: true;
      return config;
    },
    env: {
      baseUrl: "https://insiderone.com" 
    },
    chromeWebSecurity: false,
    modifyObstructiveCode: false,
    viewportWidth: 1280,
    viewportHeight: 800,
    defaultCommandTimeout: 20000,
    pageLoadTimeout: 50000,
    responseTimeout: 20000,
    experimentalSessionSupport: true,
    watchForFileChanges: false,
    blockHosts:[
    ],
    testIsolation: true,
    experimentalSessionAndOrigin: true
  },
});