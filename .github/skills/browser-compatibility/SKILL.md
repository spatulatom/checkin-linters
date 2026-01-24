---
name: browser-compatibility
description: Complete workflow for browser compatibility verification - discover build targets, add real-time linting for JavaScript APIs and CSS features, and validate build output. Use when setting up eslint-plugin-compat, Stylelint, browserslist configuration, troubleshooting compatibility issues, or implementing CI/CD browser checks.
license: MIT
metadata:
  author: Your Organization
  version: "2.0"
---

# Browser Compatibility Verification

Complete toolkit for ensuring your web application works across target browsers - from configuration discovery through real-time development feedback to final build validation.

## Quick Reference

### Three-Phase Workflow

**Phase 1: [Discover & Configure Browser Targets](#phase-1-configuration)**

- Identify what browsers your build tools currently target
- Configure targets to match project requirements
- Document hardcoded tool constraints

**Phase 2: [Real-Time Development Feedback](#phase-2-development-linting)**

- Get instant warnings for incompatible JavaScript APIs
- Catch unsupported CSS features as you write code
- Enable editor integration for immediate feedback

**Phase 3: [Validate Build Output](#phase-3-build-verification)**

- Verify build output meets browser requirements
- Catch compatibility issues from third-party packages
- Automate pre-deployment verification

### When to Use This Skill

✅ **Configuration & Setup**

- "Set up browser compatibility checking"
- "Configure browserslist for my project"
- "What browsers does my build target?"

✅ **Development Feedback**

- "Add real-time browser compatibility warnings"
- "Set up eslint-plugin-compat"
- "Check CSS feature support"

✅ **Build Validation**

- "Verify build output browser compatibility"
- "Add browser checks to CI/CD"
- "Validate dependencies don't break browser support"

✅ **Troubleshooting**

- "Why does this work in Chrome but not Safari?"
- "Debug browser compatibility issues"
- "Check if API is supported in target browsers"

## Tools Covered

| Tool                     | Purpose                   | Phase |
| ------------------------ | ------------------------- | ----- |
| **browserslist**         | Define browser targets    | 1     |
| **Vite/Next.js**         | Build tool configuration  | 1     |
| **eslint-plugin-compat** | JavaScript API checking   | 2, 3  |
| **Stylelint plugin**     | CSS feature checking      | 2, 3  |
| **es-check**             | Syntax level verification | 1, 3  |
| **doiuse**               | CSS compatibility audit   | 3     |

## Critical Concepts

### Syntax vs APIs (What Bundlers Handle vs What They Don't)

```
SYNTAX (Grammar)               →  HANDLED BY BUILD TOOLS
- Optional chaining: obj?.prop     Automatically transpiled
- Nullish coalescing: a ?? b       Converted to older syntax
- Private fields: #property        Transformed during build

APIs (Runtime Features)        →  YOUR RESPONSIBILITY TO CHECK
- fetch()                          Runs as-is, no transformation
- structuredClone()                Not polyfilled by bundlers
- IntersectionObserver             Runtime feature, not syntax
```

### Hardcoded Constraints

| Tool                | Constraint                              | Configurable?           |
| ------------------- | --------------------------------------- | ----------------------- |
| **Tailwind CSS v4** | Safari 16.4+, Chrome 111+, Firefox 128+ | ❌ No                   |
| **Vite**            | Default ES2020                          | ✅ Yes (`build.target`) |
| **Next.js**         | Uses browserslist                       | ✅ Yes (package.json)   |

## Configuration Templates

Ready-to-use configuration templates are available in `templates/` directory.
See AGENTS.md for when and how to use each template.

## Complete Documentation

For detailed step-by-step instructions, troubleshooting, and reference tables:

**Read `AGENTS.md`** for the full 900-line guide with:

- Complete procedure for all 3 phases
- Tool configuration matrix
- Browser support reference tables
- Common misconceptions for LLMs
- Known issues and workarounds
- Output examples and interpretation

**When to read what:**

- Configuration Phase → Read `AGENTS.md` Phase 1 + relevant template from `templates/`
- Development Linting → Read `AGENTS.md` Phase 2 + ESLint/Stylelint templates
- Build Verification → Read `AGENTS.md` Phase 3 + CI workflow template
- Quick audit → Read `AGENTS.md` "Quick Audit Alternative" section

## Quick Start Paths

**Path A: One-Time Audit** → Phase 1 + 3 only

```bash
npm run build
npx es-check es2020 "dist/assets/**/*.js"
npx doiuse --browsers "safari >= 14, chrome >= 90" "dist/assets/**/*.css"
```

**Path B: Full Enforcement** → All 3 phases

1. Configure targets (Phase 1)
2. Set up real-time linting (Phase 2)
3. Add build verification + CI/CD (Phase 3)

**Path C: CI/CD Integration** → Phase 3 in pipeline

- Use provided GitHub Actions workflow template

## Key Success Criteria

✅ **Configuration Complete:**

- Browser targets documented
- Build tools configured correctly
- Hardcoded constraints accepted

✅ **Development Feedback Active:**

- Real-time warnings in editor
- Developers can run pre-commit checks
- Source code passes compatibility checks

✅ **Build Verification Automated:**

- CI/CD runs compatibility checks
- No regressions from dependencies
- Production builds verified clean
