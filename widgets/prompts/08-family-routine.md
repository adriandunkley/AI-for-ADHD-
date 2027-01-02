# Family routine

*By Adrian Dunkley*

**When to use it:** When shared tasks need a visible plan without one person managing everything.

Each person chooses their own responsibilities and reminders. Avoid scoring children or adults against each other.

## Copy this complete prompt

```text
Build a Claude Artifact called Family Routine. Let household members enter a first name or nickname, choose mutually agreed routines, define a clear finish condition and select a time or trigger such as ‘after dinner’. Use a simple view with Today, Later and Done. Show unassigned tasks as unassigned, not automatically assigned to the person who created the plan. Let members trade tasks or ask for help; mark changes proposed until everyone affected agrees. Make a family-friendly printable version. Do not store medical details, private schedules or children's personal identifiers, and do not send reminders or messages externally.

Design the Artifact for someone who wants fewer distractions and fewer steps. Use one clear primary action, a generous layout, readable text, a large tap target for each button, meaningful labels, keyboard navigation, visible focus styles, no animation by default and a responsive small-screen layout. Do not use colour alone to convey meaning. Keep choices limited, offer Undo or Reset, and never use punitive language, streak penalties or urgency tricks.

Use only information the person enters. No API keys, third-party scripts, analytics, automatic uploads, account connections or network requests. No clinical advice or diagnosis. Keep entered data in the current session by default; let the user explicitly export a local record if wanted. Do not send, share, spend, alter calendars or change external records. If a feature is unavailable, say so and produce a local HTML-file alternative.

Build the functioning widget now, with clear labels and sample fictional data. Use the acceptance tests below to check the behaviour. Report which tests you actually ran and which you could not run.

Acceptance tests:
1. Create ‘Put away dishes after dinner’, with owner Alex and finish condition ‘counter clear’; show it as one task.
2. Change owner to Sam as a proposal until accepted; no silent reassignment.
3. A missed routine can be rescheduled or removed without losing points or displaying blame.
```

## Before using

Try the fictional acceptance tests before entering real information. Check the result on your device. If a control fails, ask the assistant to fix that test and repeat it. This is a suggested practical tool, not a clinical intervention.

[Back to the widget library](../README.md)
