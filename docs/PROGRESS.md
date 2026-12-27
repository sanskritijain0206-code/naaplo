# Progress log

Newest entry first. Planned work is kept separate from completed work.

## Where we are now

| Document | Status |
|---|---|
| README, REQUIREMENTS, ARCHITECTURE, BEST_PRACTICES, DECISIONS, PROGRESS | First draft written |
| TECH_STACK, ROADMAP, AI_CONTEXT, AGENTS | Not filled in yet |
| App code | Not started |

## 27 December 2026 — Connect GitHub and write the design documents
- Completed:
  - Connected the project folder to GitHub and sent the first drafts.
  - Wrote first drafts of the architecture, engineering practices, decision log and this progress log.
- Evidence: commit `fdce856` "Add project foundation drafts" has the first version of all ten files. Later drafts are in the Git history.
- Still untested:
  - No real seller has confirmed the problem yet.
  - The box, cost and profit steps have not been checked with examples solved by hand.
  - Courier divisors, price steps, zones and padding are still assumptions.
  - Nobody outside the project has reviewed the documents.
- Blocker: the frontend, backend and database are not chosen. Sanskriti can resolve this by comparing the options.
- Next action: Sanskriti fills in [TECH_STACK.md](TECH_STACK.md) with two options each for frontend, backend and database.
- Related decisions: D04 and D05 are proposed. See [DECISIONS.md](DECISIONS.md).

## 24 December 2026 — Finalise version 1 and start the documents
- Completed:
  - Fixed the version 1 scope: 13 must-have requirements.
  - Moved photo measuring to version 2.
  - Wrote first drafts of the README and requirements.
- Evidence: [README](../README.md) and [REQUIREMENTS.md](REQUIREMENTS.md).
- Still untested: whether sellers guess the box size, have paid extra because of it, and would use an app for this.
- Blocker: we have not interviewed a seller yet. Sanskriti can resolve this by contacting sellers who ship to other cities.
- Next action: Sanskriti asks 1 or 2 sellers about their last parcel.
- Related decisions: D01, D02 and D03.

## 23 December 2026 — Choose the idea
- Completed:
  - Chose the problem: home sellers may pay extra for delivery because their box is too big.
  - Chose the name NaapLo and created the GitHub repository.
  - Wrote the first list of functional and non-functional requirements.
- Evidence: the first commit in the repository, made on 23 December 2026.
- Still untested: the problem itself, because it is based on our own thinking so far.
- Blocker: the first list was too big for version 1. Resolved on 24 December.
- Next action: Sanskriti fixes the version 1 scope. Done on 24 December.
- Related decisions: none recorded on this day.

## Planned, not started

1. Fill in the four remaining documents.
2. Talk to 1 or 2 sellers.
3. Collect price lists from two couriers, with the date.
4. Solve 10 examples by hand.
5. Ask a friend to read the documents and explain NaapLo back to us.
6. Make the final reviewed commit.