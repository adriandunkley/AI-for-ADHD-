# Testing and limitations

*By Adrian Dunkley*

**Release review: 31 December 2026.**

This is a resource collection and prototype release, not a medical product. The following software and documentation checks are separate from any claim of clinical effectiveness.

| Component | What was checked | Result |
| --- | --- | --- |
| Tool finder | Eight needs, prompt output, copy feedback, reset, 390px mobile layout, no network requests or page errors | Passed in headless Chromium |
| Focus Desk | Mark finished, timer countdown/pause, park/remove idea, real text export, reload clears ideas, mobile overflow | Passed in headless Chromium |
| Time Lab | Estimate, timer and pause/resume, comparison, history, JSON export, clear, reload, desktop and mobile layouts | Passed deterministic and headless Chromium checks |
| Book Quest | Three game modes and three levels, feedback, source references, import/export, skip/review/reset, safe rendering of user input, mobile/desktop layouts | Passed simulated and headless Chromium checks |
| Visual diagrams | All eight SVGs opened, rendered to PNG and visually inspected for clipping and legibility | Passed local rendering checks |
| Links | Relative file and directory references checked against the complete repository | Passed at release |
| Claude prompts | Twelve widget specifications reviewed for clear purpose, boundaries and acceptance tests | Specification checks only; Claude-generated artifacts were not executed in an account |

## Reproduce the checks

The HTML tools run locally without a server or third-party script. Tests require Node.js; browser integration tests additionally require Playwright and a compatible browser. The tool files themselves do not require these dependencies.

- `node tools/test-focus-desk.cjs` (simulated interface test)
- `node tools/test-tool-finder-browser.cjs` (browser test; set `CHROMIUM_PATH` if needed)
- `node widgets/demo/test-time-lab.cjs` (deterministic/model and simulated interface test)
- See [Time Lab test instructions](widgets/demo/README.md) for the browser integration test.
- `node learning/test-book-game.cjs` (simulated interface test)

## What remains unverified

- Full accessibility review with real screen-reader users, different assistive technologies and people with ADHD.
- Live Claude Artifact generation and execution for every widget prompt, Gemini/ChatGPT adaptations and NotebookLM generation using your own sources.
- Clinical efficacy of any AI-assisted practice. Scores, task counts and timer measurements are not ADHD assessments.
- Future platform availability, notifications, permissions and integrations. None of these tools connects an account or promises background monitoring.

If a resource adds work or frustration, stop or adapt it. The point is to make a task easier to manage, not to complete the tool itself.
