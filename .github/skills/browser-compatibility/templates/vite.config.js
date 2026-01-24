import { defineConfig } from "vite";

export default defineConfig({
  build: {
    // Configure target browsers for Vite's build output
    // Must match your .browserslistrc targets
    target: ["safari14", "chrome90", "firefox88"],
  },
});
