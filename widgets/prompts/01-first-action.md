# First action

*By Adrian Dunkley*

**When to use it:** When a task feels too big, unclear or unpleasant to start.

Use this to decide what you can physically do next. Avoid spending more time configuring the widget than doing the task.

## Copy this complete prompt

```text
Build a Claude Artifact called First Action. It helps me turn one task into a concrete start.

Ask for the outcome, deadline if confirmed, available materials and how much time I have. Show one next action that can be started now, a finish condition, and an optional flexible work interval. Let me choose a smaller action, park a dependency, mark done or stop. If a task is blocked, show the missing input instead of marking me as unproductive. Offer a checklist of no more than three user-editable steps. Do not estimate time unless I ask and label any proposed timing.

Design the Artifact for someone who wants fewer distractions and fewer steps. Use one clear primary action, a generous layout, readable text, a large tap target for each button, meaningful labels, keyboard navigation, visible focus styles, no animation by default and a responsive small-screen layout. Do not use colour alone to convey meaning. Keep choices limited, offer Undo or Reset, and never use punitive language, streak penalties or urgency tricks.

Use only information the person enters. No API keys, third-party scripts, analytics, automatic uploads, account connections or network requests. No clinical advice or diagnosis. Keep entered data in the current session by default; let the user explicitly export a local record if wanted. Do not send, share, spend, alter calendars or change external records. If a feature is unavailable, say so and produce a local HTML-file alternative.

Build the functioning widget now, with clear labels and sample fictional data. Use the acceptance tests below to check the behaviour. Report which tests you actually ran and which you could not run.

Acceptance tests:
1. Input ‘Prepare meeting slides’, no deadline, 20 minutes; show a clear starting action and an editable finish condition without inventing a date.
2. Input ‘Send signed contract’, with no signed contract available; flag the blocker and offer a safe action such as requesting the missing document.
3. Mark the next action done, undo it, and reset. No data leaves the widget.
```

## Before using

Try the fictional acceptance tests before entering real information. Check the result on your device. If a control fails, ask the assistant to fix that test and repeat it. This is a suggested practical tool, not a clinical intervention.

[Back to the widget library](../README.md)
