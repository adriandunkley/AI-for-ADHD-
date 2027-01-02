# Learn in the way that works for you

*By Adrian Dunkley*

Start with one chapter, a work procedure or a few pages of notes. You can listen, play, explain an idea aloud, or combine these methods. Choose a short session you can pause; you do not need to finish a whole course today.

| I want to… | Start here |
|---|---|
| Play a quick learning game now | [Download and open Book Quest](book-game.html) |
| Turn a book into questions, activities and levels | [Build a game from your own material](book-to-game-prompts.md) |
| Listen to a chapter or document | [Create a NotebookLM audio overview](notebooklm-audio.md) |
| Help my family or team learn together | [Try family and business missions](learning-at-home-and-work.md) |

## Look inside Book Quest

<img src="../assets/visuals/book-quest-preview.png" alt="Book Quest screen with Recall, Choice and Match game types, three levels, an example question and source feedback" width="680" />

The preview uses an original fictional project-planning deck. The game is tested in mobile-sized and desktop browser viewports. Choice distractors come from other cards in the deck; use Recall when those options are ambiguous.

## One learning loop

![Learning loop: read or listen, recall, play, check against the source, and return another day.](../assets/visuals/learning-loop.svg)

Read or listen to a small section, recall one idea without looking, play a short game, check the source, and return another day.

Practice tests and study spread over time have evidence behind them as learning strategies. [Dunlosky et al., 2013](https://doi.org/10.1177/1529100612453266) reviewed these methods across learning contexts. The games in this repository are original tools for trying those strategies, not clinically evaluated ADHD interventions. If games add distraction, use ordinary question cards or quiet reading instead.

> You can pause mid-session, skip a task, use the source, or change the format. A game score measures responses to its questions. It says nothing about your intelligence or ADHD severity.

## Use material you have permission to use

Create question cards from your own notes, material licensed for the intended use, or public-domain works. A purchased copy does not automatically grant permission to distribute an adaptation or upload it to another service. Keep private, clinical, financial and confidential work material out of third-party tools unless your permission and data controls allow that use. Do not publish a book's text or its generated derivatives without permission.

## Tool limits

Book Quest is a self-contained HTML prototype. To run it, download `book-game.html` and open that local file in your browser; GitHub may display the source instead of running the app. It has no AI service, no account sign-in, no network access or telemetry, and no persistent storage. It uses the topic cards you provide; it does not ingest books or generate questions itself. Its companion prompts let you create question cards in an AI assistant before you import them.

## Development check

Run `node learning/test-book-game.cjs` from the repository root for a dependency-free simulated-DOM smoke test. The real browser checks covered mobile and desktop rendering, all three game modes and levels, card import/export, keyboard focus, review and local-only behavior. This prototype has not undergone a full assistive-technology accessibility audit.
