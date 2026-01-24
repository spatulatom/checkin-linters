# Browser Compatibility Skill

Complete browser compatibility verification workflow for JavaScript APIs and CSS features.

## Structure

```
browser-compatibility/
├── SKILL.md              # Quick reference (what agents see first)
├── AGENTS.md             # Complete 900-line guide (loaded when needed)
├── templates/            # Ready-to-use configuration files
│   ├── .browserslistrc
│   ├── eslint.config.nextjs.mjs
│   ├── eslint.config.vite.mjs
│   ├── .stylelintrc.json
│   ├── package-scripts.json
│   ├── ci-workflow.yml
│   └── vite.config.js
└── README.md             # This file
```

## How It Works

Following Vercel's agent skills pattern:

1. **SKILL.md** - Concise overview that agents scan first
   - Quick reference with TOC
   - When to use this skill
   - Links to AGENTS.md sections
   - Links to templates

2. **AGENTS.md** - Full detailed guide (your current doc)
   - Complete step-by-step procedures for all 3 phases
   - Reference tables
   - Common misconceptions for LLMs
   - Configuration examples

3. **templates/** - Copy-paste ready config files
   - Agents can reference these directly
   - Reduces context overhead vs inline examples

## Usage

When an agent needs help with browser compatibility, it will:

1. See the skill name/description in its skill list
2. Load SKILL.md for quick orientation
3. Load AGENTS.md sections as needed for detailed instructions
4. Reference template files when creating configurations

## Progressive Disclosure

- **Level 1:** Skill name + description (always in context)
- **Level 2:** SKILL.md quick reference (~150 lines)
- **Level 3:** AGENTS.md full guide (~900 lines)
- **Level 4:** Individual template files (only when referenced)

This minimizes context usage while providing complete information when needed.

## Compared to Multiple Skills

**Why one skill vs three separate skills?**

All three phases (Configuration → Dev Linting → Build Validation) are part of a **single workflow** for browser compatibility. They:

- Share the same browser targets
- Build on each other sequentially
- Reference each other frequently
- Are rarely needed independently

Following Vercel's pattern: Keep **related workflows together**, split **different domains apart**.

## Maintenance

When updating:

1. Edit source content in AGENTS.md
2. Update SKILL.md quick reference if sections change
3. Update templates if config patterns change
4. Keep version numbers in sync

## For Humans

While optimized for AI agents, humans can also use:

- SKILL.md for quick navigation
- AGENTS.md as comprehensive documentation
- templates/ for copy-paste configurations
