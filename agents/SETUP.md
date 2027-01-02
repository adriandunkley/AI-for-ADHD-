# Configure an assistant

The files here specify intended behaviour. They do not install agents or give them credentials.

## Project instructions

Copy [AGENTS.md](AGENTS.md) into a project or custom instruction field on a compatible platform. Add a [prompt](../prompts/). Use a redacted sample. No connector is required.

## Skills

Four [skills](../skills/) describe repeatable workflows. Each includes SKILL.md; installation methods and support differ by platform. Read the file before installing and follow your provider's current instructions.

## Tool-enabled agent

Use [agent-config.example.json](agent-config.example.json) as an illustrative design manifest, not runnable configuration. Enforce permissions outside the model.

1. Specify the account, dates, permitted sources and tools.
2. Start draft-only, with narrow read-only access.
3. Validate parameters and require approval for writes.
4. Test with synthetic inputs.
5. Test rejected approvals, duplicate prevention, incomplete data, prompt injection, missed reminders and stop controls.
6. Verify destination records. Do not treat model output as proof.

Follow the [approval checklist](approval-checklist.md). Review workplace and data handling policies before deployment.

<!-- Author: Adrian Dunkley -->
