# Try one tool

*By Adrian Dunkley*

Choose one small problem. Each tool below is an offline HTML prototype. GitHub normally shows the source code for HTML files; download the file (or the repository ZIP), then open it in your browser. No API key is needed. These examples collect no data, do not connect to AI platforms and do not store personal information between sessions.

## Find one tool

**[Download the tool finder](choose-your-tool.html).**

![Preview of the tool finder showing eight choices and a practical next step.](../assets/visuals/tool-finder-preview.png)

Choose one of eight needs, from starting a task to handling family routines. The page gives you a small next action, a prompt to copy and a way to check what happened. It is not a questionnaire or an ADHD screening instrument. Relative guide links work if you download the repository, not just the single HTML file.

## Focus Desk

**[Download Focus Desk](focus-desk.html).**

Enter one outcome, specify its smallest next step, and park other ideas without abandoning the current task. Optionally use the timer. Review or export notes before closing the page.

## Time Lab

**[Download Time Lab](../widgets/demo/time-lab.html).**

Compare your own task-duration estimates with recorded durations. Use what you observe to adjust how much time you allow for similar tasks. Do not treat the results as a clinical measure.

## Book Game

**[Download Book Game](../learning/book-game.html).**

Try the sample questions or add your own question cards from material you have permission to use. Choose a game mode and level; check answers against the actual source.

## Need a customised widget?

Use the [Claude Artifact prompt collection](../widgets/README.md) to build one. Feature availability and sharing controls vary by account. Check the generated code and keep important reminders in a trusted calendar.

Development check for Focus Desk: run `node tools/test-focus-desk.cjs` to exercise the main interactions in a simulated DOM. It does not verify notification delivery. Focus Desk also passed an actual headless Chromium mobile browser check. See [testing notes](../TESTING.md) for the other tools.
