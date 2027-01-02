# Today planner

*By Adrian Dunkley*

**When to use it:** When you have more planned work than available time.

Confirm actual calendar facts, travel and prep time before making a daily plan.

## Copy this complete prompt

```text
Build a Claude Artifact called Today Planner. I manually enter fixed commitments, available work windows, optional tasks, confirmed deadlines, durations, travel and preparation buffers. Show only one main outcome and at most two optional priorities, with the rest in a parking list. Separate fixed commitments from proposed blocks. Show total planned minutes, available minutes and overbooked gaps. Do not overlap fixed commitments. Let me edit a block, move non-essential work to later, or propose renegotiation without changing a confirmed deadline. Do not write to calendars or notify anyone.

Design the Artifact for someone who wants fewer distractions and fewer steps. Use one clear primary action, a generous layout, readable text, a large tap target for each button, meaningful labels, keyboard navigation, visible focus styles, no animation by default and a responsive small-screen layout. Do not use colour alone to convey meaning. Keep choices limited, offer Undo or Reset, and never use punitive language, streak penalties or urgency tricks.

Use only information the person enters. No API keys, third-party scripts, analytics, automatic uploads, account connections or network requests. No clinical advice or diagnosis. Keep entered data in the current session by default; let the user explicitly export a local record if wanted. Do not send, share, spend, alter calendars or change external records. If a feature is unavailable, say so and produce a local HTML-file alternative.

Build the functioning widget now, with clear labels and sample fictional data. Use the acceptance tests below to check the behaviour. Report which tests you actually ran and which you could not run.

Acceptance tests:
1. Enter a 9–10 meeting, 10–10:30 travel and a proposed task lasting 90 minutes in a one-hour free window; show the conflict and a smaller alternative.
2. Remove an optional task and update the total; keep confirmed calendar commitments unchanged.
3. A date entered as unknown stays unknown, not inferred.
```

## Before using

Try the fictional acceptance tests before entering real information. Check the result on your device. If a control fails, ask the assistant to fix that test and repeat it. This is a suggested practical tool, not a clinical intervention.

[Back to the widget library](../README.md)
