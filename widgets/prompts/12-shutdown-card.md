# Shutdown card

*By Adrian Dunkley*

**When to use it:** When your day has ended but loose ends keep competing for attention.

Use a short review that protects tomorrow without turning tonight into a planning session.

## Copy this complete prompt

```text
Build a Claude Artifact called Shutdown Card. Ask what I finished, what remains open, which deadlines are confirmed and which item must move first tomorrow. Display finished, waiting, carry-over and parked ideas. For each carry-over item, capture a next physical action and source if available. Let me choose one tomorrow start step, then export or stop. Do not schedule new tasks, prescribe sleep, measure wellbeing, or turn unfinished work into a penalty. Unknown dates remain unknown.

Design the Artifact for someone who wants fewer distractions and fewer steps. Use one clear primary action, a generous layout, readable text, a large tap target for each button, meaningful labels, keyboard navigation, visible focus styles, no animation by default and a responsive small-screen layout. Do not use colour alone to convey meaning. Keep choices limited, offer Undo or Reset, and never use punitive language, streak penalties or urgency tricks.

Use only information the person enters. No API keys, third-party scripts, analytics, automatic uploads, account connections or network requests. No clinical advice or diagnosis. Keep entered data in the current session by default; let the user explicitly export a local record if wanted. Do not send, share, spend, alter calendars or change external records. If a feature is unavailable, say so and produce a local HTML-file alternative.

Build the functioning widget now, with clear labels and sample fictional data. Use the acceptance tests below to check the behaviour. Report which tests you actually ran and which you could not run.

Acceptance tests:
1. Enter two completed tasks and three open tasks. Only one selected start step appears in the morning card.
2. An item waiting on another person remains in Waiting rather than being considered missed.
3. Export and clear the session; verify old notes are gone.
```

## Before using

Try the fictional acceptance tests before entering real information. Check the result on your device. If a control fails, ask the assistant to fix that test and repeat it. This is a suggested practical tool, not a clinical intervention.

[Back to the widget library](../README.md)
