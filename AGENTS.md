# Instructions for coding assistants

Read [README.md](README.md), [AI_CONTEXT.md](AI_CONTEXT.md), [docs/PROGRESS.md](docs/PROGRESS.md) and the relevant design documents. Inspect existing files. If instructions conflict, explain the conflict and ask for clarification.

- Plan substantial changes before editing. Stay within the requested scope.
- Preserve existing conventions and unrelated work. Ask before changing the stack or adding dependencies.
- Never include secrets or personal data in examples or commits. Do not force-push or perform destructive operations.
- Run relevant checks. Report changed files, results and anything untested.
- Propose updates to decisions and progress when the work changes them.

## NaapLo rules

- Build one small part at a time, only when Sanskriti asks for it. Explain the plan first.
- Sanskriti reviews, commits and pushes. Do not commit or push for them.
- Build only version 1 requirements. Do not add photo measuring, courier booking, payments or AI features.
- Never invent courier prices, zones, seller interviews or test results. If a price is missing, show "not available".
- Keep the box, billed weight, cost and profit calculation separate from screens and the database.
- Use millimetres, grams and paise as whole numbers, with the unit in the name, such as `weight_g`.
- Check on the server that a seller can open only their own data.
- Use the same requirement and decision IDs as the documents, such as FR-006 and D01. Do not renumber them.
- Explain new code in simple English, so Sanskriti can explain it before committing.

## Project-specific checks

There are no lint, test or build commands yet. Add them here only after they have been run successfully. Until then, follow the document checks in [docs/BEST_PRACTICES.md](docs/BEST_PRACTICES.md#verification).
