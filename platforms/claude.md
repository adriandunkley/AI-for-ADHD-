# Claude

**Start here:** a project with one method or a native Skill. Ask for an Artifact when a small visual tool helps you get started.

[Universal instructions](templates/AI-INSTRUCTIONS.md) · [Project template](templates/CLAUDE-PROJECT.md)

## Option 1: Use a Claude Project

1. Open Claude and create a private project called "My focus toolkit".
2. Select **Set project instructions** and paste the [Claude project instructions](templates/CLAUDE-PROJECT.md) and universal instructions. Save.
3. Add one or two method files to the project's knowledge area using its add-content control. If needed, paste their contents instead.
4. Start a chat inside that project and name the method.
5. If you need to resume in a new conversation, provide the [session handoff](templates/WORKFLOW-STATE.md). Project knowledge and the contents of a particular chat are different things; do not rely on a new chat recalling all prior conversation.

Example:

> Use the timeboxing method in this project's files. I have 45 minutes before school pickup. Make time for a small task and a buffer. Use Now / Next / Park / Check. Draft only.

## Option 2: Install a native Claude Skill

Claude supports Skills for eligible accounts. Access depends on plan, enabled capabilities and organisation policy. File creation or code execution may need to be enabled; do not enable broader functionality than you are comfortable using.

1. Review the skill's entire folder. It must contain `SKILL.md`, whose frontmatter describes its name and purpose. Include any necessary references, not unrelated files or confidential data.
2. Package that one skill folder as a ZIP if the interface requires it. Keep its folder structure and reference files intact.
3. Open **Plugins** in Claude, select **Add**, and use its upload option for a skill/plugin ZIP. On accounts with the earlier skill management UI, open **Customize** → **Skills** → **+** → **Create skill** → **Upload a skill**. Follow the visible interface; do not use admin controls you do not own.
4. Review the Skill, activate it, and request it by name in a chat.
5. Test with fictional information before using anything sensitive. Deactivate the skill if it produces unwanted output or takes on unrelated tasks.

If a ZIP fails because the current interface expects a plugin manifest or other format, do not try to bypass validation. Follow Claude's linked official packaging instructions, or use the project/portable route.

### Example

> Use the goal-planning skill I installed. My goal is to improve my weekly follow-through at work. Start with one small goal; do not fill a full plan until I approve the draft.

## Option 3: Create a visual, interactive Artifact

Claude Artifacts can be documents, dashboards or small interactive tools. They are separate from Skills, and they do not run in the background by default.

Use this prompt when you prefer something visual:

```text
Create an interactive Artifact for a single 15-minute focus session.
Show a large Start/Pause/Reset visual timer, one editable task, a
distraction parking list and a voluntary check-in. Offer a no-timer
mode and a clear way to exit. No streaks, guilt, rankings or penalty.

Keep data on this screen/session only, with no external network
requests, health-data collection, analytics, login, or app access.
Do not claim notifications will be sent or progress will survive reload.
Make it readable with keyboard controls, sufficient contrast,
large buttons, plain labels, reduced-motion support and no audio.
Use fictional defaults. Show source code or explain how it works.
```

Review the Artifact's behaviour and reset function. A timer in an open tab may pause or drift if that tab is suspended. Use a separate real-world timer or verified alarm if timing matters. Do not share an Artifact containing private details.

If Artifacts are unavailable, ask for a short Markdown checklist instead.

## Official documentation

Checked 31 December 2026. Features may vary by account.

- [Create and manage Projects — Anthropic](https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects)
- [Use Skills in Claude — Anthropic](https://support.claude.com/en/articles/12512180-use-skills-in-claude)
- [What are Artifacts and how do I use them? — Anthropic](https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them)

<!-- Author: Adrian Dunkley -->
