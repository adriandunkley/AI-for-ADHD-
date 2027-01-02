# Time estimator

*By Adrian Dunkley*

**When to use it:** When you need better information about how long your tasks take.

Compare your estimate and actual elapsed time privately. Treat one result as data, not proof of an ability or impairment.

## Copy this complete prompt

```text
Build a Claude Artifact called Time Lab. I enter a task name and a positive estimate in minutes, then start and stop a timer. Use the actual timestamps to calculate elapsed time; pause and resume without counting paused time. Show estimated minutes, actual minutes and the signed difference; distinguish ‘longer than estimate’ from ‘shorter than estimate’. Let me record an optional reason. Keep a session history with reusable task categories, plus a clear export button. Do not assume what caused the difference. The timer is for reference while the page is open, not a background alarm.

Design the Artifact for someone who wants fewer distractions and fewer steps. Use one clear primary action, a generous layout, readable text, a large tap target for each button, meaningful labels, keyboard navigation, visible focus styles, no animation by default and a responsive small-screen layout. Do not use colour alone to convey meaning. Keep choices limited, offer Undo or Reset, and never use punitive language, streak penalties or urgency tricks.

Use only information the person enters. No API keys, third-party scripts, analytics, automatic uploads, account connections or network requests. No clinical advice or diagnosis. Keep entered data in the current session by default; let the user explicitly export a local record if wanted. Do not send, share, spend, alter calendars or change external records. If a feature is unavailable, say so and produce a local HTML-file alternative.

Build the functioning widget now, with clear labels and sample fictional data. Use the acceptance tests below to check the behaviour. Report which tests you actually ran and which you could not run.

Acceptance tests:
1. Estimate 10 minutes, simulate 13 minutes elapsed; show 3 minutes longer.
2. Estimate 20 minutes, simulate 15 minutes; show 5 minutes shorter.
3. Pause for 30 seconds; do not add this to active time. Invalid or empty estimates must be rejected.
```

## Before using

Try the fictional acceptance tests before entering real information. Check the result on your device. If a control fails, ask the assistant to fix that test and repeat it. This is a suggested practical tool, not a clinical intervention.

[Back to the widget library](../README.md)
