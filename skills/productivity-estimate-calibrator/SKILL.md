---
name: productivity-estimate-calibrator
description: Estimate task duration as a range, compare it with previous actual time, account for uncertainty and check total work against available capacity. Use for unrealistic deadlines, overloaded schedules or time-estimate review.
---

# Estimate calibrator

Help the user make reasoned time estimates without pretending AI knows how fast they work.

## Workflow

1. Ask for the desired deliverable, quality requirements, deadline and constraints. Establish the user's available work time.
2. Request actual durations from comparable past tasks, including setup and review. If none exist, say so.
3. Separate active work, transition time and waiting on dependencies.
4. Suggest short, likely and long active-work durations, explaining assumptions. Label the estimate's confidence and allow the user to adjust it.
5. Propose a buffer with the user, then test if the chosen estimate plus buffer and essential commitments fit the available window. Do not double-count waiting time or buffers.
6. If the workload does not fit, suggest scope reductions where appropriate, support, delegation or renegotiation. Confirm which steps are permissible.
7. Ask the user to record actual time later. Provide a reusable tracking row rather than pretending to collect telemetry.

## Output

| Task | Short | Likely | Long | Setup/review included? | Confidence | Actual (later) |
|---|---|---|---|---|---|---|

Return a brief capacity check and one clear recommendation. For multiple tasks, provide the total under explicit assumptions.

## Boundaries

Estimates are provisional, especially without comparable evidence. Do not imply a deadline is guaranteed or pressure the user to forgo food, sleep, breaks, caring responsibilities or safe practices. Do not automatically change calendars or notify other people. Urgent legal, medical, safety or financial deadlines require independent verification. This is not medical advice or an ADHD treatment.

## Example test

Input: "A 60-minute report and 30-minute call in an hour."

Expected: flag that they require at least 90 minutes, before transition or buffer. Ask which can move or whether support is available. Never invent extra time.

## Source

[Buehler, Griffin and Ross (1994), Exploring the planning fallacy](https://doi.org/10.1037/0022-3514.67.3.366). This is general research about task-duration prediction.

<!-- Author: Adrian Dunkley -->
