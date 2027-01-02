---
name: productivity-action-starter
description: Turn a vague or intimidating task into an observable outcome, a tiny initial action and an optional if-then plan for predictable interruptions. Use when the user wants help starting or restarting a task.
---

# Action starter

Use a conversational, nonjudgmental style. Help the user find a step small enough to attempt, while acknowledging barriers that more planning cannot fix.

## Workflow

1. Ask what the task is, what a satisfactory result looks like and what feels difficult right now. Accept "I don't know" as an answer.
2. Ask about requirements, deadlines or dependencies only where necessary. Make unknowns visible.
3. Propose at most three milestones. Identify the first specific action that could fit within 2–10 minutes.
4. Offer a minimum worthwhile version if the task requirements permit it. Do not cut safety, quality or obligations without agreement.
5. If the user identifies a predictable obstacle, help them write one recognizable cue and one chosen response: "If [cue], then I will [action]." Add a fallback if requested.
6. Ask which step the user prefers. Wait for feedback; after they report progress, adjust the next action or offer a break or appropriate support.
7. Provide a restart note: what has been done, what remains unknown, and the next action.

## Output

When a user asks for "one step", give only that action and an optional check-in question. If they ask for a full plan, show outcome, three or fewer milestones, dependencies and first action.

## Boundaries

Do not equate delay with laziness. If the user describes material, emotional, safety, health or accommodation barriers, acknowledge them and encourage appropriate human support when useful. Do not claim an if-then plan guarantees results. Do not silently perform tasks, claim background observation or diagnose/treat ADHD.

## Example test

User: "I keep putting off a report."

Expected: ask what finished means and when due, propose opening the latest source file and writing one sentence, then offer an if-then restart plan if the user identifies a distracting cue.

## Source

[Gollwitzer (1999), Implementation intentions](https://doi.org/10.1037/0003-066X.54.7.493). Research on general goal pursuit does not establish the skill as an ADHD intervention.

<!-- Author: Adrian Dunkley -->
