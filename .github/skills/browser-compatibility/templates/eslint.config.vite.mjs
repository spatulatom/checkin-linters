import compat from "eslint-plugin-compat";

export default [
  // Phase 2: Browser compatibility for source code
  {
    files: ["src/**/*.{js,ts,jsx,tsx}"],
    plugins: { compat },
    rules: {
      "compat/compat": "warn",
    },
    // Browser targets read from .browserslistrc automatically
  },

  // Phase 3: Browser compatibility for build output
  {
    files: ["dist/assets/**/*.js"],
    plugins: { compat },
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "module",
    },
    rules: {
      "compat/compat": "warn",
    },
  },

  // Ignore dist except for the files we explicitly check above
  {
    ignores: ["dist/**", "!dist/assets/**/*.js"],
  },
];
