import { defineConfig } from "cypress";

export default defineConfig({
  reporter: "cypress-mochawesome-reporter",
  reporterOptions: {
    charts: true,
    reportPageTitle: "My Test Report",
    embeddedScreenshots: true,   // Embed screenshots in the report
    inlineAssets: true ,          // Ensures images/CSS/JS are embedded
    inlineAssets: true,
  },
  e2e: {
    setupNodeEvents(on, config) {
      require("cypress-mochawesome-reporter/plugin")(on);
      return config;
    },
  },
  screenshotOnRunFailure: true,  // Automatically take screenshot on failure
  video: true,                    // enable video recording
  experimentalRecordAllSpecs: true, // record videos for all specs
  videosFolder: "cypress/videos", // optional: specify folder
});