# Leadership desk

*By Adrian Dunkley*

**When to use it:** When you lead a team and need to preserve clear decisions, commitments and capacity.

Separate your authority from proposed delegation. Keep people's health information out of the workflow.

## Copy this complete prompt

```text
Build a Claude Artifact called Leadership Desk. Inputs: one strategic outcome, up to five active decisions, next review dates, meeting notes, known dependencies and capacity. Present the main outcome first, then a compact list of decisions and commitments. For each delegation proposal capture outcome, candidate owner, capacity check, authority, dependency, due date, definition of done and review point. Label unconfirmed names/dates as such. Draft a short meeting brief with evidence, option, risk, decision needed and next action. Do not infer agreements, assign work in external systems, send messages or create calendar invitations. Allow export to a private text record.

Design the Artifact for someone who wants fewer distractions and fewer steps. Use one clear primary action, a generous layout, readable text, a large tap target for each button, meaningful labels, keyboard navigation, visible focus styles, no animation by default and a responsive small-screen layout. Do not use colour alone to convey meaning. Keep choices limited, offer Undo or Reset, and never use punitive language, streak penalties or urgency tricks.

Use only information the person enters. No API keys, third-party scripts, analytics, automatic uploads, account connections or network requests. No clinical advice or diagnosis. Keep entered data in the current session by default; let the user explicitly export a local record if wanted. Do not send, share, spend, alter calendars or change external records. If a feature is unavailable, say so and produce a local HTML-file alternative.

Build the functioning widget now, with clear labels and sample fictional data. Use the acceptance tests below to check the behaviour. Report which tests you actually ran and which you could not run.

Acceptance tests:
1. Enter a proposed owner without confirming capacity; show ‘needs check’, not ‘assigned’.
2. Mark a decision open after a meeting; do not turn it into an approved decision without a confirmation input.
3. Edit a due date and retain it as proposed if original commitment was not confirmed.
```

## Before using

Try the fictional acceptance tests before entering real information. Check the result on your device. If a control fails, ask the assistant to fix that test and repeat it. This is a suggested practical tool, not a clinical intervention.

[Back to the widget library](../README.md)
