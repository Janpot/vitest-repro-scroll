/// <reference types="vitest/config" />

// Configure Vitest (https://vitest.dev/config/)

import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vite";

export default defineConfig({
  test: {
    /* for example, use global to avoid globals imports (describe, test, expect): */
    // globals: true,
    browser: {
      enabled: true, // Enable browser testing
      provider: playwright(),
      instances: [{ browser: "firefox" }],
      headless: true,
      viewport: {
        width: 1024,
        height: 896,
      },
    },
  },
});
