# Gemini

**Start here:** use Gemini Skills if shown in your account. Otherwise, paste a method into chat. A legacy Gem is an option only while that feature remains available.

[Universal instructions](templates/AI-INSTRUCTIONS.md) · [Skill/Gem template](templates/GEMINI-SKILL.md)

## Option 1: Install a Gemini Skill

Google reports a transition from Gems to Skills beginning in November 2026 for personal accounts and in 2027 for work and school accounts. Native Skills are available to eligible signed-in adults; account, rollout, device and workplace settings may affect access.

1. Open Gemini. In its sidebar, choose **Customize** (under **More** if needed) → **Skills**.
2. Select **Create** → **Upload**. Pick the selected toolkit's `SKILL.md` file or its skill folder/ZIP with `SKILL.md` and its needed references. If you prefer, select **Create manually** and fill in its name, purpose, and instructions with the [template](templates/GEMINI-SKILL.md).
3. Review the instructions and supported files, including references. Save or create the skill. Do not add unrelated files or private information. Skills with internet-dependent scripts are not supported.
4. In a new chat, enter `/` (or `@` if the shortcut has changed), pick your skill, and give it a small task. Activated skills may also be applied when Gemini considers them relevant; review whether the intended method was selected.
5. To stop automatic selection, revisit **Customize** → **Skills**, choose the skill and use its deactivate control. To update a packaged skill or references, review the current replacement/upload controls.

Google's Skills documentation says skills can work with Keep Activity off, but associated features that require that setting (such as connected Workspace apps) will not be available. You do not need to turn on connected apps for this toolkit's plain-text route.

### Example

> Use the attention-reset skill I provided. I have 20 minutes and three things pulling at my attention. Help me pick one task and show a two-minute restart step. Do not access Drive, Gmail or Calendar.

## Option 2: Use a legacy Gem, if it is still available

1. Open Gemini's Gem manager and choose **New Gem**.
2. Name it "My focus companion" and paste the [template](templates/GEMINI-SKILL.md) into its instructions.
3. Optionally add one method as a knowledge file. If your organisation or settings do not allow uploads, paste the instructions into the instructions field instead.
4. Preview the Gem with a fictional task and save when the response fits your needs.
5. If your Gem is migrated to a Skill, review the migrated instructions and attached files before relying on them.

Do not assume the Gems menu should appear; it is being retired on the account timetable described above.

## Option 3: Build a visual Canvas tool

Canvas can create and edit documents, app-like tools and code. In supported Gemini accounts, start a conversation with Canvas selected and supply the following:

```text
Build a minimal reusable interactive daily planner in Canvas.
Use one screen: available time, a single goal, Start action,
two optional next tasks, a parking lot and a Reset button.
Provide a no-timer mode and show flexible time estimates.
Use keyboard navigation, large touch targets, readable text,
reduced motion, no ads or tracking, and high contrast.
Keep state only for the open session. Do not connect any apps,
request private records, schedule events or send notifications.
Include a plain Markdown fallback for the same workflow.
```

Test the widget with fictional data. A Canvas tool is not an autonomous agent or a guaranteed background timer. Review sharing and privacy controls before storing anything personal. Keep a manual fallback in a private note.

## Option 4: Paste into a new conversation

Follow the [portable workflow](portable-workflow.md). It requires no native skill or Gem. You can attach your chosen Markdown method if allowed or simply paste its content.

## Official documentation

Checked 31 December 2026. Features may vary by account.

- [Create and manage Skills in Gemini — Google](https://support.google.com/gemini/answer/17094296?hl=en)
- [Transition from Gems to Skills — Google](https://support.google.com/gemini/answer/18560919?hl=en)
- [Use Gems — Google](https://support.google.com/gemini/answer/15146780?hl=en)
- [Create with Canvas — Google](https://support.google.com/gemini/answer/16047321?hl=en)

<!-- Author: Adrian Dunkley -->
