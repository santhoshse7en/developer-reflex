# Vision

## Mission

Reduce the time it takes an engineer to form the correct hypothesis under uncertainty.

Everything in this product should serve that. If a feature doesn't improve
hypothesis formation under pressure, it doesn't belong here — no matter how
fun or clever it is on its own.

## What this is

Developer Reflex trains the judgment engineers use during a live incident:
prioritizing which evidence to check, forming and discarding hypotheses,
deciding under time pressure, and calibrating confidence before committing to
an answer. Not implementation skill — LeetCode, Codewars, and HackerRank
already own that. This is closer to a flight simulator: pilots don't get
good at handling emergencies by reading the manual, they get good by
practicing the emergency, repeatedly, in a simulator that punishes bad
judgment and rewards good instincts.

## What this is not, on purpose

- Not a code editor. Players never type or execute code — see [principles.md](./principles.md).
- Not a content platform, yet. One incident exists. That's deliberate.
- Not "gamified LeetCode." The skill under test is triage and judgment, not
  syntax recall.

## Current phase: prove it deserves to exist

The project has a playable hypothesis, not a finished product. The current
job is not to build more — it's to find out whether the core loop is
actually fun, actually teaches something, and actually gets better with
repetition. That validation work — self-playtesting, then external engineer
playtesting — is tracked in [`PLAYTEST.md`](../PLAYTEST.md), which is also
where the current feature freeze and its exit criteria live.

Everything past validation — a second incident, incident packs, AI-assisted
authoring, a daily challenge — is real product surface eventually, but it's
sequenced behind evidence, not ambition. Don't treat any of that as a
committed roadmap; treat it as what becomes worth building *if* the core
loop earns it.

## Considered: daily multi-skill trainer

One recurring idea (present since the earliest brainstorming) is expanding
into a "Duolingo for engineers" — daily 10-minute sessions mixing debugging
speed, memory recall, algorithm intuition, code reading, refactoring,
incident response, syntax recall, and keyboard fluency.

Recorded here deliberately instead of built, because it conflicts with two
things already decided:

- **The feature freeze.** It's a large expansion, not a tuning change, and
  the freeze in [`PLAYTEST.md`](../PLAYTEST.md) exists precisely to stop
  scope growth before there's evidence the core loop works.
- **The principles.** Refactoring, syntax recall, and keyboard fluency as
  standalone modes imply typing or editing code, which conflicts with
  "players never type or execute code" (see [principles.md](./principles.md)).
  Memory recall and keyboard fluency also don't obviously serve the mission
  above — they train different skills, not variations on hypothesis
  formation under uncertainty.

If this direction is picked up later, it should be evaluated mode-by-mode
against principles.md rather than adopted wholesale — some of it (incident
response, debugging speed) fits the existing engine; some of it (keyboard
fluency, syntax recall) is a different product wearing the same name.

## Positioning

Internally, avoid leaning on the "flight simulator" tagline as a decision
filter — it's marketing language, not a design tool. The mission statement
above is the actual filter: does this change reduce the time to a correct
hypothesis under uncertainty, or not.
