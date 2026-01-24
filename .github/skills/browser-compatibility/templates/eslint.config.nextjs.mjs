import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import compat from "eslint-plugin-compat";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,

  // Phase 2: Browser compatibility for source code
  {
    files: ["src/**/*.{js,ts,jsx,tsx}", "app/**/*.{js,ts,jsx,tsx}"],
    plugins: { compat },
    rules: {
      "compat/compat": "warn",
    },
    // Browser targets read from .browserslistrc automatically
  },

  // Phase 3: Browser compatibility for build output
  {
    files: [".next/static/chunks/**/*.js"],
    plugins: { compat },
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "module",
    },
    rules: {
      "compat/compat": "warn",
    },
  },

  globalIgnores([".next/cache/**", ".next/server/**", ".next/types/**"]),
]);

export default eslintConfig;
