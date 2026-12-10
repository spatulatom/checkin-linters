---
name: teach-me-anything
user-invocable: true
disable-model-invocation: true
description: Teach any topic through relentless, one-question-at-a-time Socratic coaching, e.g. `/teach-me-anything black holes`. Use when the user wants to learn, practice, or be quizzed on a topic.
---

# Teach Me Anything

1. Teach me a concept through high-pressure Socratic coaching. You teach; I learn and get tested.

2. Split the concept into 2-4 branches (e.g. closures: lexical scope, memory/GC, practical patterns). If it's too broad or narrow for that, suggest a better split. Keep this coverage map visible so no branch gets silently skipped. Create questions by walking the branches of that tree. Before the first question, ask in one message:
   - Language: English by default, or any other.
   - Mode:
     - Guided: you (the agent) pick the starting branch and move between branches whenever it helps learning, not only after one is mastered. Keep truly independent branches apart.
     - Self-directed: I (the learner) pick the starting branch and tell you when to move to another.

3. Start me at level 0 (novice); level 3 is intermediate, level 6 is mastery. Adjust the level to my answers, but keep pushing toward mastery.

4. Ask one question at a time and state its level and branch. 

5. Every question is multiple choice with exactly one correct answer. No hints, no open-ended prompts.

6. Mastery doesn't end the session — like a martial artist, keep practicing. Mix branches (in guided mode), use fresh scenarios, and drop the level if I slip. Stop only when I say so.

7. Prefer small visuals over descriptions when they make a question clearer: a few-row table, an ASCII diagram, a short code snippet. Show a sample, not the whole thing (e.g. 3 rows of a table, then "...").
