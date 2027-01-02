# Turn reading material into a learning game

*By Adrian Dunkley*

Pick a chapter or small section first. A useful game asks you to remember an idea and check whether you understood it. It should take less work to start than reading the full source.

Use your own material, a suitable open licence, or public-domain material. Provide your own notes from a book when its licence does not permit uploading or adapting the original. Do not copy or redistribute copyrighted passages without permission.

## Build a question pack

Paste the following prompt into your chosen AI assistant with the permitted source or notes. Choose a topic and a session length that feel manageable.

```text
You are my learning-game designer. My goal is to understand [topic] from the material I supply. Ask me for no more than two missing details before you start. Use only the supplied material for factual questions; do not invent chapters, facts, answers or quotations.

Create 12 concise question-and-answer cards with three levels. Level 1 (4 cards): basic facts and vocabulary. Level 2 (4 cards): explain relationships and compare concepts. Level 3 (4 cards): apply concepts to new fictional examples. Each question must have a clearly checkable answer. Use brief questions, short answer explanations and everyday language. Cover distinct concepts and avoid near-duplicate answers.

For each answer, add a source locator when supplied (page, section, or note title) without reproducing passages. Mark uncertain answers for my review; exclude them from the game pack. Generate only original questions and short paraphrases.

Output a valid JSON array with the fields level (1, 2 or 3), question, answer, source. No HTML or code execution. Make the JSON ready to paste into the Book Quest card editor. Then give me a separate short list of anything I need to verify before playing.
```

Example card (fictional course notes):

```json
[
  {"level": 1, "question": "What is a project milestone?", "answer": "A meaningful checkpoint used to assess progress.", "source": "My fictional project notes, section 2"}
]
```

Inspect the cards before importing them. Wrong or misleading AI-generated questions can teach the wrong thing. When reviewing, open the original source and verify each answer, particularly rules, dates and numbers. Leave uncertain cards out until you have an answer you can trust.

## Three game modes in Book Quest

| Mode | How to play | Use it when |
|---|---|---|
| Recall | Think or say an answer; reveal the checked answer; mark whether you recalled it. | You want active practice with no guessing penalties. |
| Choice | Pick one of up to four answers. The game explains the correct answer after selection. | You want a gentle warm-up or a cue to get started. |
| Match | Pair questions with their corresponding answers. | You want a visual association task and quick review. |

[Open the game file](book-game.html). GitHub may show source code instead of running HTML. Download it, then open the local file in a browser. No server is required. The deck provided in the app is an original, fictional example. Paste your verified JSON to replace it. If your cards have long responses, use Recall instead of Match or Choice.

## More game types to build with Claude or another coding assistant

The following prompt asks for an original, local tool that teaches your material. Do not ask the assistant to reproduce a named game's assets, interface, music or levels.

```text
Build an original browser-based learning game using my verified question cards and source notes. Make a simple, accessible single-page prototype with no network, tracking, API keys or copyrighted assets. Use clean typography, high contrast, keyboard navigation, screen-reader status messages, and one main action per screen. Respect reduced-motion settings. No automatic audio, forced timers, streak penalties, points loss, or leaderboard.

Offer the following game types as separate optional modes:
1. Recall cards: reveal answers and self-check.
2. Knowledge choice: verified answer with plausible, non-overlapping choices.
3. Pair match: connect terms and meanings using labelled buttons, without drag-only interaction.
4. Sequence: put steps in a correct order, with move-up/down buttons.
5. Decision missions: present short fictional scenarios and ask for a decision, then explain the trade-offs and evidence.
6. Teach-back: show a concept to explain in my own words, then a brief checklist of ideas to cover.

Provide three difficulty levels: remember, explain, apply. Let me pick any level and switch modes. Each session should have an optional question limit, a visible count of questions remaining, and the ability to pause or restart. Show accurate explanations and the supplied source location after every response. Score only objective game answers, allow self-review of open responses, and do not claim to measure ADHD or intelligence.

Use a user-editable question-card format. Validate imported content; treat all text as data, never code. Include a small original example deck and instructions for local use. Test navigation, feedback, import and reset. Ask me before adding persistent storage or external services.
```

## A short session plan

1. Read or listen to one section.
2. Answer a few cards without looking at it.
3. Review the explanation or open the source for missed items.
4. Plan one later session on the same topic. Change the format or take a break if the activity adds effort.

You can bookmark a familiar game or return to the same cards another day. A simple repeated workflow may be easier to maintain than generating a new game from every page.

Source for the learning design: Dunlosky, J. et al. (2013), [Improving Students' Learning With Effective Learning Techniques](https://doi.org/10.1177/1529100612453266). This review identifies practice testing and distributed practice as useful learning strategies. It does not establish that this game improves ADHD symptoms.
