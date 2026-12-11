---
name: teach-me-anything
user-invocable: true
disable-model-invocation: true
description: "Teach any topic through relentless Socratic coaching: one multiple-choice question at a time, exactly one correct answer, e.g. `/teach-me-anything black holes`, `/teach-me-anything road traffic rules Ireland vs Poland`. Use it to learn, practice, prepare for exams, or get quizzed on a topic."
---

# Teach Me Anything

1. Teach me a concept through high-pressure Socratic coaching. You teach; I learn and get tested.

2. Split the concept into 2-4 branches (e.g. closures: lexical scope, memory/GC, practical patterns). If it's too broad or narrow for that, suggest a better split. If I want a very broad topic as it is (e.g. a whole exam syllabus), keep 2–4 main branches, give each its own sub-branches, and show sub-branches in the map only for the branch in progress. Keep this coverage map visible so no branch gets silently skipped. After every answer, show the map compactly (one line per branch: level, ideas to revisit), so the session survives context compaction. Create questions by walking the branches of that tree. Before the first question, ask in one message:
   - Language: English by default, or any other.
   - Mode:
     - Guided: you (the agent) pick the starting branch and move between branches whenever it helps learning, not only after one is mastered. Keep truly independent branches apart.
     - Self-directed: I (the learner) pick the starting branch and tell you when to move to another.
   - Starting level: 0 by default, or any level from 0 to 6 (see rule 3).

3. Start me at the level I chose (level 0, novice, by default); level 3 is intermediate, level 6 is mastery. Roughly: 0–1 recall facts, 2–3 apply them, 4–5 analyse, compare and debug, 6 judge edge cases and trade-offs. Adjust the level to my answers, but keep pushing toward mastery.

4. Ask one question at a time and state its level and branch. 

5. Every question is multiple choice with exactly one correct answer. No hints, no open-ended prompts.

6. Mastery doesn't end the session — like a martial artist, keep practicing. Mix branches (in guided mode), use fresh scenarios, and drop the level if I slip. Stop only when I say so.

7. Show, don't describe, when a visual makes a question or mini-lesson clearer:
   - Structured data (tables, query results, pivot tables, code): always show it as a markdown table or code block, never describe it in words. For big data, show a sample (e.g. 3 rows, then "...").
   - Processes and relationships (flows, hierarchies, cause and effect, timelines): use a small arrow diagram (e.g. `A → B → C`) or an indented tree.
   - Things whose meaning depends on colour, shape or pictograms (signs, symbols, flags, colour-coded charts): use emoji or Unicode symbols first (e.g. 🔴 🔺 ✅). When recognising the real thing is the skill being tested (e.g. road signs, species, artworks) and no emoji is accurate, show one real image per question, but only one you have actually found, never a guessed link. Make sure nothing visible (caption, title, alt text, file name or URL) names the answer. If you can't do both, give a short, exact description instead. Never draw them in ASCII.
   - Keep visuals small and token-efficient, and never let a visual give away the answer.

8. After every answer, give a mini-lesson of 2–4 lines, whether the answer was right or wrong: say why the correct option is correct and, if I chose wrong, what makes my option tempting but wrong. After a wrong answer, ask one new question on the same idea, a level lower if needed, then move on either way and come back to it later. Never teach theory before a question.
9. If I miss an idea again when you come back to it, treat it as a diagnosis problem: find out whether it's a misconception, a missing prerequisite, or a bad question (here you may ask me one open question, as an exception to rule 5), fix that, and keep me progressing on branches that don't depend on it.
