# Inbox decisions

*By Adrian Dunkley*

**When to use it:** When messages compete for attention and you cannot see what needs action.

Work from a small, redacted batch first. Keep sensitive information out of a shared Artifact.

## Copy this complete prompt

```text
Build a Claude Artifact called Inbox Decisions. I paste brief message summaries and known due dates, one item per row. Show a queue that lets me choose: act, reply, delegate, reference, wait or review. Display at most one item at a time, with original source information and verified/unknown date labels. Allow a draft next action and a candidate owner, but never infer urgency only because it arrived recently. Let me correct classifications, skip an item and export a review list. Do not connect to an inbox, send, forward, archive or delete.

Design the Artifact for someone who wants fewer distractions and fewer steps. Use one clear primary action, a generous layout, readable text, a large tap target for each button, meaningful labels, keyboard navigation, visible focus styles, no animation by default and a responsive small-screen layout. Do not use colour alone to convey meaning. Keep choices limited, offer Undo or Reset, and never use punitive language, streak penalties or urgency tricks.

Use only information the person enters. No API keys, third-party scripts, analytics, automatic uploads, account connections or network requests. No clinical advice or diagnosis. Keep entered data in the current session by default; let the user explicitly export a local record if wanted. Do not send, share, spend, alter calendars or change external records. If a feature is unavailable, say so and produce a local HTML-file alternative.

Build the functioning widget now, with clear labels and sample fictional data. Use the acceptance tests below to check the behaviour. Report which tests you actually ran and which you could not run.

Acceptance tests:
1. Enter a dated invoice reminder and an undated newsletter; preserve the date on only the first item.
2. Mark a message wait/review and confirm it remains visible in the export rather than being lost.
3. An unknown recipient or deadline must remain unknown.
```

## Before using

Try the fictional acceptance tests before entering real information. Check the result on your device. If a control fails, ask the assistant to fix that test and repeat it. This is a suggested practical tool, not a clinical intervention.

[Back to the widget library](../README.md)
