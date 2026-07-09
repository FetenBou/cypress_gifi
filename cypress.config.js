const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: true,
  env: {
    USERMAIL: "feten.boujmil@gmail.com",
    PASSWORD: "Testgifi26?"
  },

  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },

  
});

