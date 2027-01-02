# Build a personal AI widget

*By Adrian Dunkley*

A widget is a small tool you open when you need to do something. It should make one situation easier, without asking you to maintain another productivity system.

**Try one first.** Open [Time Lab](demo/time-lab.html) locally to compare an estimate against elapsed time. It works without an AI account or internet connection. Download the HTML file and open it in a browser.

![Time Lab preview, comparing a 10-minute estimate against 13 minutes spent preparing a fictional report](../assets/visuals/time-lab-preview.png)

## Choose what you need right now

| When you need help with… | Start with… |
|---|---|
| A task feels too large to begin | [First action](prompts/01-first-action.md) |
| Work consistently takes longer than expected | [Time estimator](prompts/02-time-estimator.md) |
| You have more commitments than time | [Today planner](prompts/03-today-planner.md) |
| You need to switch tasks or leave the house | [Transition card](prompts/04-transition-card.md) |
| A difficult message is taking up your attention | [Pause and choose](prompts/05-pause-and-choose.md) |
| Your inbox contains too many possible actions | [Inbox decisions](prompts/06-inbox-decisions.md) |
| You have an idea while doing something else | [Distraction gate](prompts/07-distraction-gate.md) |
| Household jobs keep falling through the cracks | [Family routine](prompts/08-family-routine.md) |
| You are running a company or leading a team | [Leadership desk](prompts/09-leadership-desk.md) |
| You need a gentle check-in to finish | [Accountability check](prompts/10-accountability-check.md) |
| A creative burst produced many ideas | [Idea-to-experiment](prompts/11-idea-to-experiment.md) |
| You need to close a day and restart tomorrow | [Shutdown card](prompts/12-shutdown-card.md) |

## Build it in Claude

1. Open a Claude conversation in a supported account. Enable the relevant Artifacts/file creation capability if it is available and your organisation allows it.
2. Copy one prompt. It asks Claude to build a self-contained interactive Artifact. Use fictional or redacted examples first.
3. Open the Artifact and check the acceptance tests in the prompt. If it does not work, tell Claude which test failed and ask it to fix that specific issue.
4. Test your own use case before entering sensitive information. Keep external sending, calendar edits, sharing, purchases and other consequential actions outside the widget unless you separately give informed approval.

An Artifact is not automatically a calendar agent, a notification service or independent clinical support. Scheduled tasks and connectors are separate capabilities. Availability changes by account, plan, region and administration settings.

### Adapt the prompts to other AI tools

- **ChatGPT:** replace “Claude Artifact” with “a self-contained HTML/React prototype in a supported code preview; also give me the complete code”. If Preview is unavailable, save the generated HTML locally and open it in your browser.
- **Gemini:** replace “Claude Artifact” with “a Canvas app with the complete editable code”. Use Canvas if supported, and check the result with the same acceptance tests.
- **Any assistant:** replace the app requirement with “a one-page interactive HTML file using only native browser features, no dependencies or remote requests”. Copy the code into a local file, review it, and open it yourself.

## What to check before using a widget

- Is there one clear next action and a visible way to stop?
- Can you operate it with a keyboard, and can a screen reader identify controls?
- Does the small screen layout work?
- Can you correct an incorrect entry, undo it or start again?
- Does it preserve source dates and label estimates as estimates?
- Is it useful without giving it sensitive information?
- Does it avoid automatic decisions, shame, streak pressure or clinical claims?

**Safety:** Keep a reliable independent alarm for appointments and deadlines. Do not treat a browser timer as a dependable notification when a tab is closed. Review the code before using a generated widget with real data.

## Product references

Official documentation, checked 31 December 2026:

- [Claude Artifacts](https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them)
- [Claude interactive connectors](https://support.claude.com/en/articles/13454812-use-interactive-connectors-in-claude)
- [Claude scheduled tasks](https://support.claude.com/en/articles/13854387-schedule-recurring-tasks-in-claude-cowork)
- [ChatGPT code blocks and previews](https://help.openai.com/en/articles/20001246-working-with-writing-blocks-and-code-blocks-in-chatgpt)
- [Gemini Canvas](https://support.google.com/gemini/answer/16047321)

These are practical design prompts, not a claim that the named tools have been clinically validated for ADHD. The prompts have been checked against their acceptance-test specifications, but their generated Claude outputs must be tested in your own account.
