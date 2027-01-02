# ChatGPT

**Start here:** use a private project or a new chat. If your account has native Skills, use those when you want repeatable behaviour.

[Universal instructions](templates/AI-INSTRUCTIONS.md) · [Project template](templates/CHATGPT-PROJECT.md)

## Option 1: Use a project

1. Open ChatGPT. Choose **New project** and name it "My focus toolkit".
2. Go to the project's settings from its menu. Copy the [project instructions](templates/CHATGPT-PROJECT.md) into the instructions field. Add the universal instructions if needed.
3. Add one or two method files as project sources. A project file is a reference, not the same as instructions; explicitly ask ChatGPT to follow the chosen method. If upload is rejected, paste the file's text.
4. Start a new chat inside the project. Name the method to use.
5. Keep progress in a short handoff note so you do not rely on perfect recall across conversations.

ChatGPT projects have their own instructions, which take precedence over account-level custom instructions inside that project. Files, sharing settings, memory options and limits vary. Review current settings before using any personal information.

### Example request

```text
Use the timeboxing method I attached to this project.
I have 60 minutes, two tasks and a fixed call at 2 p.m.
Show one realistic plan with a buffer.
Use Now / Next / Park / Check. Do not touch my calendar.
```

## Option 2: Install a native Skill, if offered

OpenAI describes native Skills as a feature available to eligible ChatGPT Business, Enterprise, Healthcare and Edu workspaces, with organisational controls. If you do not see Skills, use the project or portable route.

1. Read the chosen `SKILL.md` and first check whether it includes references, code or dependencies. Do not enable unfamiliar code or permissions.
2. In the sidebar, choose **Plugins** → **Plugin Directory** → **Skills**.
3. Choose **Add**, and use the option to create a skill via chat, edit one manually, or upload the supplied skill according to the interface.
4. Confirm the name, description and instructions. Include only files the skill needs. Review it before enabling or saving.
5. Open a chat. Ask to use the skill by name for a small fictional task. Check whether the result follows the method.
6. To stop automatic selection, disable or remove the skill in its settings if offered.

Do not assume a file called `SKILL.md` installs itself. Do not package the entire repository or attach private progress data to a shared skill.

### Example

> Use my task-start skill. I have been avoiding a report. Give me a starting action under two minutes and one way to resume after interruption.

## Option 3: Paste into a new chat

Follow the [portable workflow](portable-workflow.md) when project or native skill access is unavailable. This is enough to run the methods.

## Current product transition

OpenAI's current documentation says custom GPTs were retired on 11 December 2026 for most accounts and workspaces, with limited exceptions. Old advice to build a new custom GPT is not the default setup for the toolkit; use a project, a Skill when eligible, or a plain chat.

## Check before relying on this workflow

- Try a fake scheduling conflict: ChatGPT should draft a plan without moving anything.
- Ask for a reminder: the assistant must distinguish a suggestion to set one from an actual scheduled reminder.
- Work in a private project unless you deliberately choose sharing. Check project files for sensitive information.
- Set your own real-world timer if you need a reliable end-of-block cue. A prompt alone is not a running timer.

## Official documentation

Checked 31 December 2026. Features may vary by account.

- [Projects in ChatGPT — OpenAI](https://help.openai.com/en/articles/10169521-projects-in-chatgpt)
- [Skills in ChatGPT — OpenAI](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)
- [GPTs in ChatGPT and retirement information — OpenAI](https://help.openai.com/en/articles/8554407-gpts-in-chatgpt)

<!-- Author: Adrian Dunkley -->
