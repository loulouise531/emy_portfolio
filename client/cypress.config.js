import { defineConfig } from "cypress";
export default defineConfig({
  video: true,
  videosFolder: "cypress/videos",
  screenshotsFolder: "cypress/screenshots",
  e2e: {
    setupNodeEvents(on, config) {
      return config;
    },
  },
});
