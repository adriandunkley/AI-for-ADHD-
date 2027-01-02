# Transition card

*By Adrian Dunkley*

**When to use it:** When switching between tasks takes planning.

Try a simple handoff routine between study, home, travel and meetings.

## Copy this complete prompt

```text
Build a Claude Artifact called Transition Card. Ask me about my current activity, next activity, next start time if known, what I need to bring, travel time and any preparation. Show a three-part checklist: close the current task, prepare what is needed, begin the next task. Let me choose a buffer and calculate a proposed departure/stop time from a confirmed start time. Clearly label unknown durations. Allow a printable checklist or private export. Never add a calendar event or claim a notification has been scheduled.

Design the Artifact for someone who wants fewer distractions and fewer steps. Use one clear primary action, a generous layout, readable text, a large tap target for each button, meaningful labels, keyboard navigation, visible focus styles, no animation by default and a responsive small-screen layout. Do not use colour alone to convey meaning. Keep choices limited, offer Undo or Reset, and never use punitive language, streak penalties or urgency tricks.

Use only information the person enters. No API keys, third-party scripts, analytics, automatic uploads, account connections or network requests. No clinical advice or diagnosis. Keep entered data in the current session by default; let the user explicitly export a local record if wanted. Do not send, share, spend, alter calendars or change external records. If a feature is unavailable, say so and produce a local HTML-file alternative.

Build the functioning widget now, with clear labels and sample fictional data. Use the acceptance tests below to check the behaviour. Report which tests you actually ran and which you could not run.

Acceptance tests:
1. Meeting starts at 14:00, travel 15 minutes and buffer 10 minutes; calculate proposed departure 13:35.
2. If the start time is unknown, leave departure time unspecified.
3. Complete a step, undo it and change one duration; recompute proposed departure.
```

## Before using

Try the fictional acceptance tests before entering real information. Check the result on your device. If a control fails, ask the assistant to fix that test and repeat it. This is a suggested practical tool, not a clinical intervention.

[Back to the widget library](../README.md)
