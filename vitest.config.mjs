import { playwright } from "@vitest/browser-playwright"
import { defineConfig } from "vitest/config"

export default defineConfig({
  test: {
    include: ["test/**/*.test.js"],
    restoreMocks: true,
    unstubGlobals: true,
    // The storage tests share sessionStorage and localStorage, so run the files one after another
    fileParallelism: false,
    browser: {
      enabled: true,
      provider: playwright(),
      headless: true,
      screenshotFailures: false,
      instances: [{ browser: "chromium" }, { browser: "firefox" }],
    },
  },
})
