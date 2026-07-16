# Principles

These are guardrails, not features. When a future idea is tempting — "just a
little code editor," "just a small random element," "just one fabricated
stat to make the postmortem feel richer" — check it against this list first.
If it violates a principle, that's a reason to say no, not a detail to
negotiate around.

## Players never type or execute code

The skill under test is judgment — what to investigate, what to believe,
when to commit — not implementation. Every interaction is a structured
choice: pick an action, pick a hypothesis, pick a confidence level. This is
the single biggest thing that makes this different from LeetCode-with-a-timer,
and the easiest principle to accidentally erode one "small" feature at a time.

## Every action costs something

Investigation is never free. Time spent checking one thing is time not spent
checking another. If a mechanic lets a player see everything without a
tradeoff, it's not testing prioritization anymore — it's testing patience.

## Every clue should eliminate possibilities, not just add trivia

A clue that doesn't move the player closer to or further from a hypothesis is
set dressing, not gameplay. Red herrings are fine and necessary — they teach
the "what changed, is it actually related" instinct — but they still have to
be resolvable with evidence, not just noise.

## Confidence always matters

Declaring how sure you are is part of the decision, not an afterthought
bolted onto the answer. A correct guess at high confidence should score
better than the same correct guess at low confidence, and a wrong guess at
high confidence should cost more than a cautious one. See the Confidence
Lock mechanic in [mechanics.md](./mechanics.md).

## Failure teaches, it doesn't just punish

A wrong hypothesis costs points and time, but it doesn't end the round
without explanation, and it doesn't feel like "Game Over." The player learns
something was eliminated and keeps going. This was a deliberate design choice
early on, reconciling two mechanics that could have been built as "cheap
guess with no consequence" and "one irreversible final answer" — instead
every guess is a real, informative decision.

## Never fabricate data

If a stat isn't backed by real numbers, don't show it. The postmortem screen
originally shipped with a made-up "faster than 97% of players" line computed
from a formula, not real player data. It was removed and replaced with an
honest "community benchmarks unlock once enough runs are collected" — because
a fabricated stat doesn't just mislead once, it tells the player everything
else on the screen might be fake too. Trust, once spent, is expensive to earn
back. This applies to the debug overlay too, in reverse: it's allowed to show
"true" internal state to the developer precisely because it's not player-facing.

## Luck never wins

Outcomes follow from the evidence a player gathered and the reasoning they
applied to it — not randomness. If a future incident variant system is built,
which root cause is "true" for a given run must still be fully discoverable
from the evidence graph, not effectively a coin flip dressed up as clues.

## The engine knows nothing about the subject matter

`useIncidentGame` and its components have no knowledge of Redis, payments, or
anything specific to "Friday Deployment." An incident is entirely a data
file shaped by `IncidentSpec`. This isn't a purity rule for its own sake —
it's the thing that determines whether a second incident is "add a JSON
file" or "modify the engine," which is the actual test of whether this is a
reusable platform or a one-off. See `.claude/project-memory.md` for where
that boundary currently lives in the code.
