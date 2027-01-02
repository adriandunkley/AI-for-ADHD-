# Accountability check

*By Adrian Dunkley*

**When to use it:** When a gentle checkpoint might help you return to a task.

Choose an accountability arrangement, rather than assuming someone is available or willing.

## Copy this complete prompt

```text
Build a Claude Artifact called Accountability Check. Let me choose a task, a definition of done, a checkpoint and optional trusted-person involvement. Show a brief check-in: started, blocked, finished or changed plan. If blocked, ask for one barrier and propose one smaller next action that I can edit. If another person is involved, generate a consent-respecting draft check-in request, not an automatic message. Progress is private by default; no ranking, comparison, shame, streaks or automatic escalation. Offer an optional export of what helped and what got in the way.

Design the Artifact for someone who wants fewer distractions and fewer steps. Use one clear primary action, a generous layout, readable text, a large tap target for each button, meaningful labels, keyboard navigation, visible focus styles, no animation by default and a responsive small-screen layout. Do not use colour alone to convey meaning. Keep choices limited, offer Undo or Reset, and never use punitive language, streak penalties or urgency tricks.

Use only information the person enters. No API keys, third-party scripts, analytics, automatic uploads, account connections or network requests. No clinical advice or diagnosis. Keep entered data in the current session by default; let the user explicitly export a local record if wanted. Do not send, share, spend, alter calendars or change external records. If a feature is unavailable, say so and produce a local HTML-file alternative.

Build the functioning widget now, with clear labels and sample fictional data. Use the acceptance tests below to check the behaviour. Report which tests you actually ran and which you could not run.

Acceptance tests:
1. Mark a task blocked; offer one next action instead of a failure warning.
2. Draft a check-in request to a trusted person but do not send.
3. After choosing stop or changed plan, hide the old checkpoint and let the user restart.
```

## Before using

Try the fictional acceptance tests before entering real information. Check the result on your device. If a control fails, ask the assistant to fix that test and repeat it. This is a suggested practical tool, not a clinical intervention.

[Back to the widget library](../README.md)
