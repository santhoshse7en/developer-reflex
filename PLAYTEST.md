# Playtest Log

## 🚧 Feature Freeze

No new gameplay features until:

- 20 self-play sessions completed
- This log contains recurring patterns (the same observation showing up across multiple runs, not a one-off impression)
- At least 3 recurring issues identified

This exists to protect against solving imaginary problems. If you're reading
this and tempted to add a feature, check the count below first.

Runs logged so far: **0 / 20**

---

After every run of Friday Deployment, add an entry below (newest first).
Be honest, not diplomatic — "boring" and "unfair" are useful data, "fine" is not.

The question that matters more than any single run: after finishing, did you
want to play another incident, or did it just feel "neat"?

**Look for repeated signals, not single impressions.** "I ignored Customer
Reports" on Run 3 is an opinion. The same observation on Runs 3, 5, 8, and 11
is evidence the action isn't valuable enough. Don't fix anything off one run
— wait for the pattern to repeat.

**Patterns section — add once there's enough data to summarize, not before.**
Once you're past ~10-15 runs, tally things like: how often each action gets
ignored, which hypothesis gets guessed first and how often, which clue felt
most/least useful, average solve time. Twenty pages of individual notes
should compress into a short summary you can actually design from. Don't
build this section pre-emptively while the log is still thin.

Tip: press `Ctrl+Shift+D` (or load the page with `?debug=true`) for a
developer overlay showing panic level, root causes, and a live score preview
per confidence level — useful for sanity-checking a run without reconstructing
state in your head.

---

## Success criteria (draft — revise as real data comes in)

| Metric | Target |
| --- | --- |
| Average completion time | 4–6 min |
| Wrong guesses per run | < 1.5 |
| Unused actions | < 30% |
| Panic reaches Level 4 | 50–70% of runs |
| Time spent feeling stuck | < 30 seconds at a stretch |

---

## Run template

Answer these five prompts every time — they're more actionable than a bare "fun/not fun":

- At what moment did I first suspect the correct root cause?
- Which clue changed my mind?
- Which action felt like busy work?
- Did I feel rushed, or simply pressured? (different things)
- What was the most satisfying moment?

```markdown
## Run #N — YYYY-MM-DD

Time:
Score:
Result: solved / escalated

First hypothesis:
Why?

First suspected the real root cause at:
Clue that changed my mind:
Action that felt like busy work:
Rushed or pressured?
Most satisfying moment:

Notes:
-
-

Wanted to play another one immediately? yes / no / meh
```
