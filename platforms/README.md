# Use the toolkit in your AI assistant

**Choose one assistant and one workflow. You do not need to install the whole library.**

| I use… | Start here | Reuse it later |
|---|---|---|
| ChatGPT | [ChatGPT guide](chatgpt.md) | Project instructions, or a native Skill if eligible |
| Claude | [Claude guide](claude.md) | Project instructions or native Skills |
| Gemini | [Gemini guide](gemini.md) | Native Skills where offered, or a legacy Gem |
| Any other assistant | [Portable Markdown workflow](portable-workflow.md) | Copy and paste the instructions again |

```mermaid
flowchart LR
    A["Pick one problem"] --> B["Choose one method"]
    B --> C["Read one skill file"]
    C --> D["Paste or install"]
    D --> E["Try one small task"]
    E --> F["Keep, change, or stop"]
```

[<img src="../assets/diagram-credit.svg" width="600" alt="Adrian Dunkley · github.com/adriandunkley/AI-for-ADHD-"/>](https://github.com/adriandunkley/AI-for-ADHD-)

## First five minutes

1. Find one method that fits what is hard today in the [productivity toolkit](../productivity/) or [attention toolkit](../attention/).
2. Open the matching skill in the [skills library](../skills/). If using the plain Markdown route, copy its instructions.
3. Paste the [universal assistant instructions](templates/AI-INSTRUCTIONS.md) and the chosen method into a new chat.
4. Tell the assistant what you are trying to do and how much time and energy you have.
5. Use the first suggestion only. Ask it to simplify if you feel overwhelmed.

**Example to try now:**

> I am finding it hard to start. I have 20 minutes and low energy. Help me choose one realistic task, break it into a first action under two minutes, then show me how to resume if interrupted. Do not make calendar changes.

## Templates you can reuse

- [Universal productivity instructions](templates/AI-INSTRUCTIONS.md)
- [ChatGPT project instructions](templates/CHATGPT-PROJECT.md)
- [Claude project instructions](templates/CLAUDE-PROJECT.md)
- [Gemini skill or Gem instructions](templates/GEMINI-SKILL.md)
- [Portable session state](templates/WORKFLOW-STATE.md)

## What installation means here

A Markdown file is a readable set of instructions. On its own it cannot run a timer, change a calendar, install software, send a notification, or act in the background.

A **native skill** registers reusable instructions in an assistant that supports skills. A **project** stores instructions and source files in a particular workspace. A **portable prompt** puts instructions directly in a chat. All three can help structure a workflow. None grants access or permission on its own.

Native product features can change by account, plan, region, device, or organisation settings. In late 2026, Google began its transition from Gems to Skills for personal accounts, and OpenAI retired custom GPTs for most accounts. Follow the guide for the feature you actually see. If it is unavailable, use the portable route.

Keep files free of passwords, private medical records, client names, bank details and other sensitive information. Draft before acting; review any proposed external action. This library supports planning and attention management; it does not diagnose ADHD or replace clinical care.

**Documentation checked:** 31 December 2026. See the linked official product pages in each guide. No live account installation or compatibility test is claimed.

<!-- Author: Adrian Dunkley -->
