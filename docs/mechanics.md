# Mechanics

Plain-language description of how the game actually works, as currently
built. This is the product-design reference; for the code that implements
it, see `.claude/project-memory.md` and `src/hooks/useIncidentGame.ts`.

## The loop

```
Briefing → Investigate → Commit a diagnosis → Resolved or rejected → Postmortem
```

A player reads the incident briefing, investigates using a limited set of
actions, and at any point can commit a diagnosis with a declared confidence
level. A correct diagnosis ends the round successfully. A wrong one costs
points and time but doesn't end the round — the player keeps investigating
and can try again, until either they diagnose correctly or the clock runs
out.

## Pressure: two clocks in one

There's a single countdown (5 minutes for the current incident), but it
drains from two sources at once:

- **Ambient time** — it just counts down in real time, always.
- **Action cost** — every investigative action (reading logs, checking
  metrics, asking a teammate) has its own time cost, deducted immediately on
  top of the ambient countdown.

This means standing still still costs you, and investigating everything
costs you faster. The player can't wait out the clock and can't
investigate everything either — every action taken is an action not taken
elsewhere.

## Evidence and the Notebook

Each action reveals one or more pieces of evidence. Revealed evidence is
automatically pinned to a running Notebook so the player never has to
remember something they've already learned — the game tests reasoning over
evidence, not memory of it.

Some evidence points toward the true root cause. Some is a red herring —
real, plausible-looking, but ultimately unrelated (a pre-existing auth delay,
a database that turns out to be perfectly healthy). Distinguishing "this
changed and is suspicious" from "this changed but isn't the cause" is the
actual skill being tested.

## Panic Meter

A five-level escalation tied to elapsed time, independent of what the player
has discovered. It doesn't block anything — it's atmosphere and urgency, a
signal that the world keeps moving whether or not the player has a theory
yet. Purely time-driven for now; it could eventually react to player
behavior (e.g. escalate faster on repeated wrong guesses), but doesn't today.

## Confidence Lock

Before committing a diagnosis, the player declares how confident they are
(20/40/60/80/100%). This isn't cosmetic — it directly scales both the reward
for being right and the penalty for being wrong:

- **Correct diagnosis:** score = a flat resolution bonus + a time bonus
  (bigger the more time is left) + a confidence bonus (bigger the higher the
  declared confidence) − any penalties accumulated from earlier wrong
  guesses this round.
- **Wrong diagnosis:** costs points (scaled up by how confident they claimed
  to be — a wrong guess at 100% confidence costs more than a wrong guess at
  20%) and a fixed time penalty, then returns the player to investigating.

The intent: overclaiming confidence should be genuinely risky, and hedging
should be genuinely safer but leave real reward on the table. A player who
consistently guesses low-confidence-but-correct isn't optimizing well
either.

## Postmortem

After the round (solved or timed out), the player sees:

- **Score**, diagnosis, confidence, and a breakdown of actions taken vs.
  useful vs. wasted (wasted = actions that were flavor/context rather than
  actually diagnostic — tracked per-action in the incident data, invisible
  to the player during play).
- **Root cause explanation** — what actually happened and why the red
  herrings weren't it.
- **Timeline Replay** — a chronological log of every decision made
  (`0:07 View Deployment`, `0:42 Diagnosed "Redis pool exhaustion" — solved`),
  letting the player review their own reasoning path after the fact.
- **Community stats** — currently a placeholder ("unlocks once enough runs
  are collected"). See the "never fabricate data" principle in
  [principles.md](./principles.md) for why this isn't populated with made-up
  numbers.

## Debug overlay (developer-only)

Toggled with `Ctrl+Shift+D` or `?debug=true`. Shows the true state of the
round — panic level, which hypothesis is actually correct, running score
penalties, and a live "what would I score right now, per confidence level"
table. It exists to make balancing legible without mentally reconstructing
state while playing; it is never shown to a player during a real attempt.
