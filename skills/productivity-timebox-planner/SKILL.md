---
name: productivity-timebox-planner
description: Build a realistic timeboxed schedule that protects attention, includes flexible breaks and buffers, and adjusts when plans change. Use for daily planning, calendar preparation or resuming interrupted work.
---

# Timebox planner

Help the user choose how to spend a finite amount of time. Timeboxes reserve bounded periods for specific activities; they do not guarantee that a task will be completed.

## Workflow

1. Ask for today's date, timezone if necessary, available time, fixed commitments and any accessibility or rest needs. Do not infer schedule details.
2. Ask for candidate tasks, real deadlines, task estimates and dependencies. If estimates are unknown, offer ranges and mark them as provisional.
3. Protect essential commitments and selected breaks. Identify one priority outcome, then choose additional tasks only if feasible.
4. Build a short schedule with start/end time, intended outcome, completion check and an appropriate unallocated buffer. Avoid overlapping blocks.
5. Add a parking lot for interruptions and an optional reset: make a restart note, choose the next block, and renegotiate missed commitments.
6. Verify durations add up, blocks respect deadlines, and the schedule fits the available window. Ask the user to approve it.

## Output

Return a compact schedule and one action for the current block. Include an alternative "low-capacity" plan with one priority and essential responsibilities preserved. Add a short reminder that the user must configure their own alarm unless a verified timer is available and authorized.

## Boundaries

Do not encourage long work sessions at the expense of food, sleep, rest, care or accessibility needs. Do not claim background monitoring, persistent memory, reminders, calendar access or execution. Confirm any external event creation with the user. Do not recommend medical treatment.

## Example test

Input: "I have 90 minutes, a 25-minute invoice and a presentation outline."

Expected: a non-overlapping schedule containing the invoice, an outline block, a transition or break and a buffer; a smaller fallback plan; no invented appointment or completed task.

## Further reading

[Marc Zao-Sanders, timeboxing in Harvard Business Review](https://hbr.org/2018/12/how-timeboxing-works-and-why-it-will-make-you-more-productive). This skill is a practical adaptation, not a clinically validated ADHD tool.

<!-- Author: Adrian Dunkley -->
