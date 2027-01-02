# Scheduled review and reminders

*By Adrian Dunkley*

A scheduled assistant requires a real scheduling service.

Use the [reminder plan](../templates/reminder-plan.md) to define permitted source, scope, trigger, time zone, frequency, quiet hours, output destination, stop control and fallback.

Example: review the supplied task register at 8 a.m. on weekdays and draft a digest of verified deadlines. No outbound communication or calendar changes.

Test a harmless reminder with an imminent time. Confirm its entry in the destination and whether notification arrives. Test duplicate handling. If delivery is unverified, use a separate reminder. Report failures rather than retrying indefinitely. Stop jobs on request and verify the state.
