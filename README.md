# Developer Reflex

**"Flight simulator for engineering judgment."**

Not another LeetCode clone. Most coding-practice sites train implementation —
can you write the algorithm. Developer Reflex trains the skills senior
engineers actually use during an incident: forming a hypothesis, prioritizing
which evidence to check next, deciding under time pressure, and calibrating
how confident you really are before you commit to an answer.

There's no code editor. You never write or execute code. Every interaction is
a structured decision: click an investigation, read what it reveals, form a
theory, declare your confidence, commit.

## The core loop

```
Incident briefing
      ↓
Investigate (each action costs time)
      ↓
Form a hypothesis + declare confidence
      ↓
Right → resolved · Wrong → penalty, keep investigating
      ↓
Postmortem: score, root cause, timeline replay
```

A countdown timer and a rising "panic meter" apply pressure throughout. Every
action you take — reading logs, checking metrics, asking a teammate — costs
seconds off the clock, so you can't investigate everything. Guessing wrong
doesn't end the round, but it costs points and time, so committing is a real
risk/reward decision, not a lucky final click.

## What's playable right now

One hand-authored incident, **"The Friday Deployment"**: a deploy just
shipped, payment success rate is cratering, and revenue is bleeding out in
real time. Investigate deployment history, metrics, logs, customer reports,
and a teammate's tip; eliminate red herrings (a pre-existing JWT delay, a
perfectly healthy database); diagnose the real cause (Redis connection pool
exhaustion) before the clock runs out.

## Try it

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Press `Ctrl+Shift+D` (or load the page with `?debug=true`) for a developer
overlay — panic level, the full hypothesis list with the correct one marked,
and a live "score if solved now" preview per confidence level. It's there to
help you understand the game while tuning it, not for players.

## Project status

The gameplay loop is built and working end-to-end, and the codebase is
currently **feature-frozen** on purpose. See [`PLAYTEST.md`](./PLAYTEST.md)
for why, and for the self-playtesting log driving whatever comes next —
tuning, a second incident, root-cause variants, or something else entirely,
decided from evidence rather than guesses.

## Design docs

- [`docs/vision.md`](./docs/vision.md) — the mission and what phase this is in
- [`docs/principles.md`](./docs/principles.md) — guardrails for what not to build
- [`docs/mechanics.md`](./docs/mechanics.md) — how the game actually works, in plain language

## How it's built

Everything about an incident — its briefing, its evidence tree, the actions
that reveal that evidence, the hypotheses, the panic thresholds — lives in a
single data file shaped by `IncidentSpec` ([`src/types/incident.ts`](./src/types/incident.ts)).
The engine that runs the game ([`src/hooks/useIncidentGame.ts`](./src/hooks/useIncidentGame.ts))
has no knowledge of Redis, payments, or anything incident-specific — it only
knows about actions, evidence, hypotheses, and time. Adding a second incident
should mean adding a new data file, not touching the engine.

Stack: Next.js (App Router, Turbopack), TypeScript, Tailwind.

More implementation detail lives in [`.claude/project-memory.md`](./.claude/project-memory.md).
