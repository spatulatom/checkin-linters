# Browser Compatibility Verification Guide

**Version:** 2.0 | **Last Updated:** January 2026

---

## Table of Contents

1. [Goal](#1-goal)
2. [Context](#2-context)
3. [Constraints](#3-constraints)
4. [Procedure](#4-procedure)
5. [Output Contract](#5-output-contract)
6. [Checklist](#6-checklist)
7. [Reference Tables](#7-reference-tables)
8. [Complete Configuration Files](#8-complete-configuration-files)
9. [Common Misconceptions](#9-common-misconceptions-for-llms)

---

## 1. Goal

**Primary Objective:** Establish a complete browser compatibility verification workflow, from understanding current defaults through real-time development feedback to final build validation.

### Phase 1: Discover & Configure Browser Support Settings

**Objectives:**

- Identify what browsers your build tools are currently targeting (the defaults)
- Understand which defaults can be overridden and which are hardcoded
- Configure browser targets to match your project requirements

**Key Questions to Answer:**

- What browser versions does Vite/Next.js output support by default?
- Can Tailwind CSS v4's browser targets be changed? (Spoiler: No - hardcoded to Safari 16.4+, Chrome 111+, Firefox 128+)
- Where do I configure targets that CAN be overridden?

**Deliverables:**

- `.browserslistrc` file with your target browsers (for tools that respect it)
- Understanding of which tools ignore your configuration
- Documented acceptance of any hardcoded targets (e.g., Tailwind v4)

### Phase 2: Real-Time Feedback for Source Code

**Objectives:**

- Get instant compatibility warnings as you write code
- Catch incompatible APIs and CSS features during development
- Enable editor integration for immediate feedback

**Key Outcomes:**

- ESLint warns about unsupported JavaScript APIs in VS Code (e.g., `structuredClone()` in Safari < 15.4)
- Stylelint warns about unsupported CSS features (e.g., `container-queries` in Chrome < 105)
- Developers fix issues before committing code

**Deliverables:**

- Configured `eslint-plugin-compat` for JavaScript API checking
- Configured Stylelint plugin for CSS feature checking
- Working editor integration (warnings visible in IDE)

### Phase 3: Validate Build Output (Source of Truth)

**Objectives:**

- Verify that build output (including dependencies) meets browser requirements
- Catch compatibility issues introduced by third-party packages
- Establish automated pre-deployment verification

**Key Outcomes:**

- Build output JavaScript checked for incompatible APIs
- Build output CSS checked for unsupported features
- CI/CD pipeline fails if compatibility violations detected

**Deliverables:**

- npm scripts for checking build output
- CI/CD workflow integration
- Zero compatibility warnings in production builds

### Overall Success Criteria

✅ **Configuration Phase:**

- Documented browser support targets (minimum versions)
- All configurable tools set to correct targets
- Hardcoded tool targets documented and accepted

✅ **Development Phase:**

- Real-time warnings appear in editor for incompatible code
- Developers can run `npm run lint:compat` before committing
- Source code passes compatibility checks

✅ **Deployment Phase:**

- Build output verification runs in CI/CD
- No compatibility regressions from dependencies
- Automated blocking of incompatible code reaching production

---

## 2. Context

### Essential Concepts

Modern web development involves distinct layers with different compatibility concerns:

| Layer                      | Role                       | Browser Compatibility                   |
| -------------------------- | -------------------------- | --------------------------------------- |
| **Build Tools**            | Transform source to output | Configurable per tool (see Constraints) |
| **Linters**                | Check code quality         | NO browser checking by default          |
| **Compatibility Checkers** | Verify browser support     | Phase 2 & 3 tools                       |

### Key Vocabulary

| Term              | Definition                                         | Example                           |
| ----------------- | -------------------------------------------------- | --------------------------------- |
| **Syntax**        | Language grammar rules                             | `?.`, `??`, arrow functions       |
| **API**           | Runtime functions/objects                          | `fetch()`, `IntersectionObserver` |
| **CSS Feature**   | CSS property, value, or at-rule                    | `display: grid`, `@layer`         |
| **Transpilation** | Converting modern syntax to older equivalent       | `?.` → ternary operator           |
| **Polyfill**      | JavaScript code that provides missing browser APIs | `core-js` for `structuredClone()` |

### Critical Distinction: Syntax vs APIs

```
SYNTAX (Grammar)               →  HANDLED BY BUILD TOOLS
- Optional chaining: obj?.prop     Automatically transpiled by bundler
- Nullish coalescing: a ?? b       Bundler converts to older syntax
- Private fields: #property        Transformed during build

APIs (Vocabulary)              →  YOUR RESPONSIBILITY TO CHECK
- fetch()                          Runs as-is, no transformation
- structuredClone()                Not polyfilled by bundlers
- IntersectionObserver             Runtime feature, not syntax
```

**Key Insight:** Build tools transpile syntax automatically based on their target configuration. APIs run unchanged and must be checked separately with compatibility tools.

---

## 3. Constraints

### Hard Constraints (Cannot Be Changed)

| Tool/Feature        | Constraint                                                      | Impact                                                                                                              |
| ------------------- | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| **Tailwind CSS v4** | Hardcoded to Safari 16.4+, Chrome 111+, Firefox 128+            | Cannot be configured via browserslist or any config file                                                            |
| **Bundlers & APIs** | Do NOT polyfill JavaScript APIs                                 | APIs like `fetch()`, `IntersectionObserver` run as written - you must add polyfills manually or check compatibility |
| **Data Sources**    | eslint-plugin-compat uses MDN data, stylelint uses caniuse-lite | Databases may lag behind and update at different rates                                                              |

### Soft Constraints (Configurable)

| Aspect                        | Configuration Method                                                           |
| ----------------------------- | ------------------------------------------------------------------------------ |
| **Vite JS Target**            | `build.target` in vite.config.js                                               |
| **Next.js JS Target**         | `browserslist` in package.json                                                 |
| **ESLint Browser Targets**    | `.browserslistrc` or `browserslist` in package.json (NOT in eslint.config.js)  |
| **Stylelint Browser Targets** | `browsers` array in .stylelintrc.json (or browserslist - but see Known Issues) |

### Known Issues (As of January 2026)

1. **eslint-plugin-compat:**
   - Ignores `settings.browsers` in eslint.config.js (MUST use .browserslistrc)
   - `requestIdleCallback` detection inconsistent (#648)

2. **stylelint-no-unsupported-browser-features v8.0.5:**
   - VS Code extension ignores `.browserslistrc` (CLI works correctly)
   - Workaround: Use inline `browsers` array in .stylelintrc.json

3. **ESLint static analysis limitation:**
   - Cannot detect fallbacks (will warn even if you handle incompatibility properly)
   - Solution: Add `// eslint-disable-next-line compat/compat` for intentional usage with fallbacks

---

## 4. Procedure

### Implementation Path

Choose based on your needs:

- **Path A:** Quick one-time audit → Phase 1 + 3 only
- **Path B:** Full ongoing enforcement → All 3 phases
- **Path C:** Add CI/CD automation → Phase 3 in pipeline

---

### Phase 1: Discover & Configure Browser Targets

**Step 1.1: Discover What Each Tool Actually Targets**

⚠️ **Critical:** `npx browserslist` only shows the browserslist query result. It does NOT tell you what Vite, Tailwind, or other tools actually target if they ignore browserslist.

🚨 **BLIND SPOT:** Phase 1 only discovers **syntax targets** (ES2020 = `?.`, `??`, etc.). You are **completely blind** to **JavaScript APIs** (fetch, IntersectionObserver, structuredClone) until Phase 2. Build tools transpile syntax but leave APIs unchanged—there's no discovery for APIs, only verification via eslint-plugin-compat.

| Tool                | How to Discover                                           | Default if Not Configured                            |
| ------------------- | --------------------------------------------------------- | ---------------------------------------------------- |
| **Vite JS**         | Check `build.target` in vite.config.js                    | ES2020 (Safari 14+, Chrome 80+, Firefox 72+)         |
| **Next.js JS**      | Check `browserslist` in package.json or .browserslistrc   | `"defaults"` query → run `npx browserslist defaults` |
| **Tailwind v4 CSS** | Cannot be configured - hardcoded                          | Safari 16.4+, Chrome 111+, Firefox 128+              |
| **JS APIs** 👁️      | **Cannot discover** - need Phase 2 (eslint-plugin-compat) | Unknown until you check                              |

**Step 1.2: Document Discovered Defaults**

Fill in what you discovered:

| Tool            | Discovered Current Target                           | Desired Target                     | Gap?                   |
| --------------- | --------------------------------------------------- | ---------------------------------- | ---------------------- |
| Vite JS         | (e.g., ES2020 default or configured value)          | (e.g., ES2020)                     | ✅ Match / ❌ Mismatch |
| Next.js JS      | (e.g., "defaults" or configured query)              | (e.g., chrome >= 90, safari >= 14) | ✅ / ❌                |
| Tailwind v4 CSS | Safari 16.4+, Chrome 111+, Firefox 128+ (hardcoded) | (e.g., safari >= 14)               | ⚠️ Constraint          |

**Example Completed:**
| Tool | Discovered Current Target | Desired Target | Gap? |
|------|--------------------------|----------------|------|
| Vite JS | ES2020 (default) | ES2020 | ✅ Match |
| Next.js JS | No config → defaults (Chrome 109+, Safari 15.6+) | chrome >= 90, safari >= 14 | ❌ Need config |
| Tailwind v4 CSS | Safari 16.4+ (hardcoded) | safari >= 14 desired | ⚠️ Can't change - accept or replace Tailwind |

**Step 1.3: Create Browser Target Configuration**

Create `.browserslistrc` at project root. Use the template file `templates/.browserslistrc` as a starting point:

```
chrome >= 90
firefox >= 88
safari >= 14
edge >= 90
```

**Step 1.4: Configure Build Tools**

For Vite, add build.target to vite.config.js. See `templates/vite.config.js` for complete example:

```javascript
// vite.config.js
export default defineConfig({
  build: {
    target: ["safari14", "chrome90", "firefox88"],
  },
});
```

For Next.js (already uses browserslist from package.json or .browserslistrc):

```json
// package.json
{
  "browserslist": ["chrome >= 90", "firefox >= 88", "safari >= 14"]
}
```

**Step 1.5: Verify Configuration Took Effect**

⚠️ **Important:** Configuration ≠ Reality. Verify your settings are actually used:

```powershell
# Build your project
npm run build

# Verify JS transpilation (npx auto-installs es-check temporarily)
npx es-check es2020 "dist/assets/**/*.js"        # Vite
npx es-check es2020 ".next/static/chunks/**/*.js" # Next.js
# ✅ Pass = Build tool respected your target config
# ❌ Fail = Config ignored or syntax exceeds ES2020

# Note: This ONLY checks syntax (?.  ??  #private)
# Does NOT check APIs (fetch, structuredClone) - need Phase 2 for that
```

**If Verification Fails:**

- Vite: Check vite.config.js is actually being loaded
- Next.js: Ensure browserslist is in package.json OR .browserslistrc at project root
- Both: Check for typos in config

✅ **Phase 1 Complete:** Browser targets discovered, configured, and verified

---

### Phase 2: Real-Time Source Code Feedback

**Step 2.1: Install Dependencies**

```powershell
# JavaScript API checking
npm install -D eslint eslint-plugin-compat browserslist

# CSS feature checking
npm install -D stylelint stylelint-no-unsupported-browser-features
```

**Step 2.2: Configure ESLint**

Create `eslint.config.mjs`. Use the appropriate template:

- Next.js: `templates/eslint.config.nextjs.mjs`
- Vite: `templates/eslint.config.vite.mjs`

Example for basic setup:

````javascript
import compat from "eslint-plugin-compat";

export default [
  {
    files: ["src/**/*.{js,ts,jsx,tsx}", "app/**/*.{js,ts,jsx,tsx}"],
    plugins: { compat },
    rules: {
      "compat/compat": "warn",
    },
    // Browser targets read from .browserslistrc automatically
  },
];
```. Use `templates/.stylelintrc.json` as a template

**Step 2.3: Configure Stylelint**

Create `.stylelintrc.json`:

```json
{
  "plugins": ["stylelint-no-unsupported-browser-features"],
  "rules": {
    "plugin/no-unsupported-browser-features": [
      true,
      {
        "browsers": ["chrome >= 90", "firefox >= 88", "safari >= 14"],
        "severity": "warning"
      }
    ]
  }
}
````

> ⚠️ **Note:** Inline. See `templates/package-scripts.json` for complete examples (Next.js and Vite) `browsers` array used due to VS Code extension bug with .browserslistrc

**Step 2.4: Add Development Scripts**

Add to `package.json`:

```json
{
  "scripts": {
    "lint:compat": "eslint src app && stylelint \"src/**/*.css\" \"app/**/*.css\""
  }
}
```

**Step 2.5: Verify Editor Integration**

1. Install VS Code extensions: ESLint, Stylelint
2. Open a file with incompatible code
3. Verify warning appears in editor

✅ **Phase 2 Complete:** Real-time warnings active in development

---

### Phase 3: Validate Build Output

**Step 3.1: Configure Build Output Checking**

Update `eslint.config.mjs` to include build output:

```javascript
import compat from "eslint-plugin-compat";

export default [
  // Phase 2: Source code checking
  {
    files: ["src/**/*.{js,ts,jsx,tsx}", "app/**/*.{js,ts,jsx,tsx}"],
    plugins: { compat },
    rules: { "compat/compat": "warn" },
  },

  // Phase 3: Build output checking (source of truth)
  {
    files: [".next/static/chunks/**/*.js"], // or "dist/assets/**/*.js" for Vite
    plugins: { compat },
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "module",
    },
    rules: { "compat/compat": "warn" },
  },
];
```

**Step 3.2: Add Build Verification Scripts**

Add to `package.json`:

```json
{
  "scripts": {
    "lint:compat": "eslint src app && stylelint \"src/**/*.css\" \"app/**/*.css\"",
    "lint:compat:build": "eslint \".next/static/chunks/**/*.js\" && stylelint \".next/static/css/**/*.css\""
  }
}
```

**Step 3.3: Verify Build Output**

````powershell
# Build the project
npm run build

# Check build output for compatibility issues
npm run lint:compat:build
```. Use `templates/ci-workflow.yml` as a template

**Step 3.4: Add CI/CD Integration**

Create `.github/workflows/ci.yml`:

```yaml
name: Browser Compatibility Check

on: [push, pull_request]

jobs:
  compatibility:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: "18"
      - run: npm ci
      - run: npm run build
      - run: npm run lint:compat:build
````

✅ **Phase 3 Complete:** Build output verification automated

---

### Quick Audit Alternative (Phase 1 + 3 Only)

⚠️ **LIMITATION:** This quick audit only checks **syntax** and **CSS features**. It does NOT check **JavaScript runtime APIs** (fetch, structuredClone, IntersectionObserver, etc.). For complete coverage including APIs, you MUST do Phase 2 (eslint-plugin-compat).

If you need a quick one-time check without full setup:

```powershell
# Build your project
npm run build

# Check JavaScript SYNTAX level (NOT APIs)
npx es-check es2020 "dist/assets/**/*.js"  # Vite
npx es-check es2020 ".next/static/chunks/**/*.js"  # Next.js
# ✅ Checks: Arrow functions, ?., ??, #private, etc.
# ❌ Does NOT check: fetch(), structuredClone(), IntersectionObserver, etc.

# Check CSS features
npx doiuse --browsers "safari >= 14, chrome >= 90" "dist/assets/**/*.css"  # Vite
npx doiuse --browsers "safari >= 14, chrome >= 90" ".next/static/css/**/*.css"  # Next.js
# ✅ Checks: grid, flexbox gap, @layer, container queries, etc.
```

💡 **Why the limitation?** Build tools (SWC, esbuild) transpile **syntax** but leave **APIs** unchanged. APIs run as-is in the browser. Only eslint-plugin-compat (Phase 2) can detect unsupported APIs.

---

## 5. Output Contract

### Expected Outputs by Tool

#### eslint-plugin-compat

**Success (No Issues):**

```
(No output - all APIs supported)
```

**With Warnings:**

```
src/utils.ts
  12:5  warning  IntersectionObserver API is not supported in Safari 11  compat/compat
  23:8  warning  structuredClone is not supported in Safari < 15.4       compat/compat
```

**Interpretation:**

- ✅ No output = All APIs supported in target browsers
- ⚠️ Warnings = Specific APIs unavailable in listed browsers
- ❌ Error = Plugin misconfigured or .browserslistrc missing

---

#### Stylelint Plugin

**Success (No Issues):**

```
(No output - all CSS features supported)
```

**With Warnings:**

```
src/styles.css
  5:3  ⚠  CSS Container Queries are not supported by Chrome < 105  plugin/no-unsupported-browser-features
  12:1 ⚠  @layer is not supported by Safari < 15.4                  plugin/no-unsupported-browser-features
```

---

#### es-check (Quick Audit)

**Success:**

```
✓ ES-Check passed! All files are ES2020 compatible.
```

**Failure:**

```
error: SyntaxError: Unexpected token '?' (dist/main.js:23:15)
Files analyzed: 5
Errors found: 1
```

**Interpretation:**

- ✅ Pass = Build transpilation working correctly for target
- ❌ Fail = Build target misconfigured or transpilation failed

---

#### doiuse (Quick Audit)

**Output Example:**

```
dist/main.css:1:1: CSS Grid Layout not supported by: IE 11
dist/main.css:45:3: CSS Variables not supported by: IE 11
dist/main.css:200:5: backdrop-filter not supported by: Firefox < 103
```

Format: `file:line:col: feature not supported by: browsers`

---

## 6. Checklist

### Phase 1: Configuration Checklist

- [ ] Define target browsers (minimum versions)
- [ ] Create `.browserslistrc` file in project root
- [ ] Configure build tool targets (Vite vite.config.js or Next.js package.json)
- [ ] Document hardcoded tool constraints (e.g., Tailwind v4)
- [ ] Verify browserslist query: `npx browserslist`
- [ ] Accept or mitigate hardcoded constraints

### Phase 2: Development Feedback Checklist

- [ ] Install `eslint-plugin-compat` and `browserslist`
- [ ] Install `stylelint` and `stylelint-no-unsupported-browser-features`
- [ ] Configure ESLint with compat plugin for source files
- [ ] Configure Stylelint with browser targets
- [ ] Add `lint:compat` script to package.json
- [ ] Install VS Code extensions (ESLint, Stylelint)
- [ ] Test with known incompatible code (verify warnings appear)
- [ ] Run `npm run lint:compat` successfully

### Phase 3: Build Verification Checklist

- [ ] Add build output paths to ESLint config
- [ ] Add build output paths to Stylelint config
- [ ] Add `lint:compat:build` script to package.json
- [ ] Run build: `npm run build`
- [ ] Run build verification: `npm run lint:compat:build`
- [ ] Create CI/CD workflow file
- [ ] Test CI/CD pipeline
- [ ] Document any known compatibility limitations

### Maintenance Checklist (Quarterly)

- [ ] Update browserslist database: `npx update-browserslist-db`
- [ ] Review browser targets based on analytics
- [ ] Check for plugin updates
- [ ] Re-run full audit: `npm run build && npm run lint:compat:build`
- [ ] Update documentation

---

## 7. Reference Tables

### Tool Configuration Matrix

| Tool                     | Config Location                   | Respects browserslist? | Default Target            |
| ------------------------ | --------------------------------- | ---------------------- | ------------------------- |
| **Vite JS**              | `build.target` in vite.config.js  | ❌ No                  | es2020                    |
| **Next.js JS**           | `browserslist` in package.json    | ✅ Yes                 | Per browserslist          |
| **Tailwind v4**          | Hardcoded                         | ❌ No                  | Safari 16.4+, Chrome 111+ |
| **eslint-plugin-compat** | `.browserslistrc` or package.json | ✅ Yes                 | defaults                  |
| **Stylelint plugin**     | `browsers` in .stylelintrc.json   | ⚠️ CLI only            | defaults                  |

### Phase-to-Tool Mapping

| Phase       | Tools                                             | Purpose             | Check Frequency        |
| ----------- | ------------------------------------------------- | ------------------- | ---------------------- |
| **Phase 1** | browserslist, vite.config.js, package.json        | Configuration       | Once per setup         |
| **Phase 2** | eslint-plugin-compat, Stylelint                   | Source code linting | Real-time + pre-commit |
| **Phase 3** | eslint-plugin-compat, Stylelint (on build output) | Build verification  | Pre-deployment + CI/CD |

### ES Version to Browser Mapping

| ES Version | Safari | Chrome | Firefox | Key Features                    |
| ---------- | ------ | ------ | ------- | ------------------------------- |
| **ES2015** | 10+    | 51+    | 54+     | `class`, `let`, `const`, arrows |
| **ES2018** | 12+    | 71+    | 78+     | Rest/spread properties          |
| **ES2020** | 14+    | 80+    | 72+     | `?.`, `??`, `?.()`              |
| **ES2022** | 15.4+  | 94+    | 93+     | Private fields `#`, `.at()`     |

### Common API Browser Support

| API                       | Safari | Chrome | Firefox | Checked By             |
| ------------------------- | ------ | ------ | ------- | ---------------------- |
| `fetch()`                 | 10.1+  | 42+    | 39+     | eslint-plugin-compat   |
| `IntersectionObserver`    | 12.1+  | 51+    | 55+     | eslint-plugin-compat   |
| `structuredClone()`       | 15.4+  | 98+    | 94+     | eslint-plugin-compat   |
| `Promise.withResolvers()` | 17.4+  | 119+   | 121+    | Manual (not in DB yet) |

### Common CSS Feature Browser Support

| Feature           | Safari | Chrome | Firefox | Checked By       |
| ----------------- | ------ | ------ | ------- | ---------------- |
| CSS Grid          | 10.1+  | 57+    | 52+     | Stylelint plugin |
| CSS Variables     | 9.1+   | 49+    | 31+     | Stylelint plugin |
| `@layer`          | 15.4+  | 99+    | 97+     | Stylelint plugin |
| Container Queries | 16+    | 105+   | 110+    | Stylelint plugin |
| CSS Nesting       | 16.5+  | 112+   | 117+    | Stylelint plugin |

---

## 8. Complete Configuration Files

### Next.js Project (All 3 Phases)

**File: `.browserslistrc`**

```
chrome >= 90
firefox >= 88
safari >= 14
edge >= 90
```

**File: `eslint.config.mjs`**

```javascript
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
```

**File: `.stylelintrc.json`**

```json
{
  "plugins": ["stylelint-no-unsupported-browser-features"],
  "rules": {
    "plugin/no-unsupported-browser-features": [
      true,
      {
        "browsers": [
          "chrome >= 90",
          "firefox >= 88",
          "safari >= 14",
          "edge >= 90"
        ],
        "severity": "warning"
      }
    ]
  }
}
```

**File: `package.json` (scripts section)**

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "lint:compat": "eslint src app && stylelint \"src/**/*.css\" \"app/**/*.css\"",
    "lint:compat:build": "eslint \".next/static/chunks/**/*.js\" && stylelint \".next/static/css/**/*.css\""
  },
  "devDependencies": {
    "eslint": "^9.0.0",
    "eslint-plugin-compat": "^7.0.0",
    "eslint-config-next": "^15.0.0",
    "stylelint": "^16.0.0",
    "stylelint-no-unsupported-browser-features": "^8.0.5",
    "browserslist": "^4.23.0"
  }
}
```

**File: `.github/workflows/ci.yml`**

```yaml
name: Browser Compatibility Check

on: [push, pull_request]

jobs:
  compatibility:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: "18"
      - run: npm ci
      - run: npm run build
      - run: npm run lint:compat:build
```

---

### Vite Project Differences

**Key Changes from Next.js config above:**

1. **vite.config.js:** Add `build.target` configuration

   ```javascript
   export default defineConfig({
     build: { target: ["safari14", "chrome90", "firefox88"] },
   });
   ```

2. **eslint.config.mjs:** Change file paths
   - Source: `"src/**/*.{js,ts,jsx,tsx}"`
   - Build output: `"dist/assets/**/*.js"`
   - Global ignores: `["dist/**", "!dist/assets/**/*.js"]`

3. **package.json scripts:** Change paths

   ```json
   {
     "lint:compat": "eslint src && stylelint \"src/**/*.css\"",
     "lint:compat:build": "eslint \"dist/assets/**/*.js\" && stylelint \"dist/assets/**/*.css\""
   }
   ```

4. **.browserslistrc & .stylelintrc.json:** Same as Next.js

---

## 9. Common Misconceptions (For LLMs)

### ❌ "browserslist controls all browser compatibility"

**✅ CORRECT:** Only some tools respect browserslist:

- ✅ Uses: eslint-plugin-compat, Next.js SWC
- ❌ Ignores: Vite/esbuild, Tailwind CSS v4

### ❌ "Configure browser targets in `settings.browsers` in eslint.config.mjs"

**✅ CORRECT:** eslint-plugin-compat ignores `settings.browsers`. Must use:

- `.browserslistrc` file, OR
- `browserslist` field in package.json

### ❌ "ESLint checks browser compatibility by default"

**✅ CORRECT:** ESLint core only checks code quality. Browser compatibility requires **eslint-plugin-compat** plugin.

### ❌ "TypeScript compiles code for older browsers"

**✅ CORRECT:** In Vite/Next.js:

- TypeScript with `noEmit: true` only type-checks
- Bundler (esbuild/SWC) handles transpilation
- `tsconfig.json` target ignored by bundlers

### ❌ "`ecmaVersion` in ESLint ensures browser compatibility"

**✅ CORRECT:** `ecmaVersion` tells ESLint's parser what syntax to understand. Has zero effect on browser compatibility.

### ❌ "Checking source code is enough"

**✅ CORRECT:** Dependencies can introduce incompatible code.

**Best practice:** Check BOTH source (Phase 2) and build output (Phase 3)

---

**Document Metadata:**

- **Type:** Technical procedure + reference guide
- **Audience:** Developers AND AI coding assistants
- **Maintenance:** Quarterly or when major tool updates occur
- **Keywords:** browser compatibility, eslint-plugin-compat, stylelint, browserslist, Next.js, Vite, Tailwind CSS v4
