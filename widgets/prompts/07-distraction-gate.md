# Distraction gate

*By Adrian Dunkley*

**When to use it:** When a new thought interrupts what you were doing.

Capture an idea without deciding whether to act on it today.

## Copy this complete prompt

```text
Build a Claude Artifact called Distraction Gate. Display one selected task at the top and one fast capture field. On capture, save the idea to a session parking tray and return focus to the current task. Do not give captured ideas deadlines automatically. Add a deliberate review button, where I can tag each item ‘action’, ‘idea’, ‘question’, ‘delegate’ or ‘discard’. Let me promote one item only after I choose it; support Undo and export. Disable distracting animation, notifications and gamified scoring.

Design the Artifact for someone who wants fewer distractions and fewer steps. Use one clear primary action, a generous layout, readable text, a large tap target for each button, meaningful labels, keyboard navigation, visible focus styles, no animation by default and a responsive small-screen layout. Do not use colour alone to convey meaning. Keep choices limited, offer Undo or Reset, and never use punitive language, streak penalties or urgency tricks.

Use only information the person enters. No API keys, third-party scripts, analytics, automatic uploads, account connections or network requests. No clinical advice or diagnosis. Keep entered data in the current session by default; let the user explicitly export a local record if wanted. Do not send, share, spend, alter calendars or change external records. If a feature is unavailable, say so and produce a local HTML-file alternative.

Build the functioning widget now, with clear labels and sample fictional data. Use the acceptance tests below to check the behaviour. Report which tests you actually ran and which you could not run.

Acceptance tests:
1. Capture ‘Check new marketing idea’ while writing a report; current task stays unchanged.
2. Review the parked idea, change its tag and export. Unreviewed notes remain captured.
3. Delete a note then undo the deletion.
```

## Before using

Try the fictional acceptance tests before entering real information. Check the result on your device. If a control fails, ask the assistant to fix that test and repeat it. This is a suggested practical tool, not a clinical intervention.

[Back to the widget library](../README.md)
