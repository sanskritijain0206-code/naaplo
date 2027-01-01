# Progress log

Newest entry first. Planned work is kept separate from completed work.

## Where we are now

| Document | Status |
|---|---|
| All ten documents | Updated for Express, final review by Sanskriti pending |
| App code | One function gives the box, cost, profit and saving, with tests. No login, database or screens yet |

## 1 January 2027 — Join the rules into one answer
- Completed: `src/calculation/estimate.js`, which gives the box, cost, profit and saving together, and warns when the box and padding weight cross a price step (FR-020).
- Evidence: seven new tests in `test/estimate.test.js`. All 34 tests pass.
- Still untested: the padding, the GST rate, and the 10 examples solved by hand.
- Blocker: no price list from a second courier yet.
- Next action: solve the 10 examples by hand, then build login.
- Related decisions: D04, D09, D10 and D11.

## 30 December 2026 — Build the calculation rules
- Completed: the rules for the right box, billed weight, delivery cost, profit and saving, with real India Post prices.
- Evidence: commits `861e98c`, `260583b` and `a837291`. All 27 tests pass.
- Still untested: the padding, the GST rate, and the 10 examples solved by hand.
- Blocker: no price list from a second courier yet.
- Next action: join the rules into one answer and check it by hand.
- Related decisions: D09, D10 and D11.

## 29 December 2026 — Set up the empty app
- Completed: an Express server, one start page, a health check, three tests, and lint and format checks.
- Evidence: `npm test`, `npm run lint` and `npm run format:check` pass, and the page shows "Server is running."
- Still untested: putting it online, and the database, which is not connected yet.
- Blocker: real courier prices, size rules and zones. Sanskriti can resolve this by collecting price lists from two couriers.
- Next action: solve 10 examples by hand, then build the calculation.
- Related decisions: D07.

## 29 December 2026 — Choose Express and update the design
- Completed:
  - Sanskriti chose Express instead of Next.js.
  - Rewrote the technology comparison using the developer's real skills, time and budget.
  - Added the diagram, the job of each part and the risks to the architecture.
- Evidence: D07 in [DECISIONS.md](DECISIONS.md).
- Still untested: the hosting choice, and everything listed as untested on 27 December.
- Blocker: real courier prices, size rules and zones are still missing. Sanskriti can resolve this by collecting price lists from two couriers.
- Next action: set up an empty app that starts and passes a health check.
- Related decisions: D06 superseded, D07 accepted, D08 proposed.

## 27 December 2026 — Connect GitHub and write the remaining documents
- Completed:
  - Connected the project folder to GitHub and sent the first drafts.
  - Wrote first drafts of the architecture, technology choices, engineering practices, roadmap, decision log, progress log, AI context and agent instructions.
- Evidence: commit `fdce856` "Add project foundation drafts" has the first version of all ten files. Later drafts are in the Git history.
- Still untested:
  - No real seller has confirmed the problem yet.
  - The box, cost and profit steps have not been checked with examples solved by hand.
  - Courier divisors, price steps, zones and padding are still assumptions.
  - The proposed technologies have not been tried.
  - Nobody outside the project has reviewed the documents.
- Blocker: real courier prices, size rules and zones are missing. Sanskriti can resolve this by collecting price lists from two couriers.
- Next action: Sanskriti reads all ten documents and checks them for contradictions.
- Related decisions: D04, D05 and D06, all accepted. See [DECISIONS.md](DECISIONS.md).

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

1. Review all ten documents.
2. Talk to 1 or 2 sellers.
3. Collect a price list from a second courier, with the date.
4. Solve 10 examples by hand.
5. Ask a friend to read the documents and explain NaapLo back to us.
6. Join the rules into one answer.
