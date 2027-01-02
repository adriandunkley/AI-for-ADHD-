# Design for attention and choice

*By Adrian Dunkley*

This project is for people who may find long instructions, interruptions or complicated interfaces difficult. There is no single ADHD design that works for everyone. Start with a person's preferences and let them change the tool.

## Design decisions

| Design choice | Reason |
| --- | --- |
| One clear starting action | Reduces the number of decisions needed to get started. |
| Short steps and visible progress | Helps a user return to a task after an interruption. |
| Colour and diagrams with text alternatives | Provides another way to understand information without relying on colour alone. |
| Optional games, audio and timers | Lets the user select the format and pace. |
| No compulsory streaks, shame, or aggressive countdowns | Avoids adding pressure to an already difficult task. |
| Visible pause, skip, reset and exit controls | Preserves choice and makes a mistake recoverable. |
| Offline examples and small, permitted inputs | Avoids a mandatory account and minimizes data exposure. |

Use keyboard-operable controls, clear labels, visible focus, high contrast, readable text and a layout that works on narrow screens. Provide static text alternatives for diagrams. Do not animate or play sound automatically. Disable motion by default if it could distract from the task, and never make flashing effects or rapid reactions necessary for completion.

These design objectives draw on [W3C cognitive accessibility guidance on helping users focus](https://www.w3.org/WAI/WCAG2/supplemental/objectives/o5-user-focus/) and [clear content](https://www.w3.org/WAI/WCAG2/supplemental/objectives/o3-clear-content/), as well as [WCAG 2.2](https://www.w3.org/TR/WCAG22/). They are design targets, not a certification that this repository is fully compliant.

## Before release

- Check whether the reader knows what to do first, where they are, and how to stop.
- Test the smallest screen and typical desktop screen. Test keyboard controls, zoom, visible focus, and feedback.
- Read each diagram and its alt text. Make sure the same essential information is available in text.
- Try empty, incorrect, unusually long and unexpected inputs. Confirm that user-entered text is not interpreted as code.
- Check whether the app sends or stores data. Tell the user what it does before they enter information.
- Label untested clinical claims and integrations honestly. A working interface does not establish medical benefit.

See [testing notes](TESTING.md) for the checks performed on this release and limitations that remain.
