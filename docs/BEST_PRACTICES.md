# Engineering practices

These are the rules we follow when we build. So far we have the empty app and the calculation rules.

## Naming and modules

- Use the same words everywhere: seller, box, product, courier, estimate and parcel. For example, we never call a box a "package" in one place and a "carton" in another.
- Put the unit in the name: `weight_g`, `length_mm`, `price_paise`. This stops us from mixing grams with kilograms.
- Keep each job in its own module:

| Module | Its one job |
|---|---|
| Accounts | Register, log in and log out. Password reset comes later |
| Boxes | Save and list the seller's boxes |
| Products | Save and list the seller's products |
| Box suggestion | Find the smallest box that fits |
| Delivery cost | Find the zone, billed weight and price |
| Profit | Calculate profit and saving |

- Box suggestion, delivery cost and profit do not depend on screens or the database, so each can be tested alone.
- Courier prices, divisors, zones and padding are stored as data, never typed inside the code.

## Input, permissions and secrets

- Check every input on the server, even if the screen has already checked it. Example: a box with length 0 is refused.
- Take the seller's identity from the login session. Check that each box, product or parcel belongs to that seller before showing or changing it.
- Only an admin can change prices, rules, zones and padding.
- Store passwords only as salted hashes.
- Send values to SQL as parameters (`$1`, `$2`), never by joining text.
- Keep passwords, keys and database addresses in a `.env` file that Git ignores. Share only a `.env.example` file with empty values.
- Never put a real seller's or buyer's details in code, test data, screenshots or commits.

## Screen states

| State | What NaapLo shows |
|---|---|
| Loading | "Calculating", with the button turned off so it is not pressed twice |
| Empty | "No boxes yet. Add your first box" |
| No answer | "No box fits" with the size needed, or "not available" for a courier. Never a guessed cost |
| Error | What went wrong in simple words, beside the field if possible. Typed details stay |
| Retry | A "Try again" button. Trying again never saves the same thing twice |

Every cost says "estimated" and shows the price update date.

## Testing

For each requirement, we test success, invalid input and denied access where relevant. Examples:

| Requirement | Success | Invalid input | Denied access |
|---|---|---|---|
| FR-002 Save a box | Box appears in the list | Zero length: error, not saved | Not logged in: refused |
| FR-006 Suggest a box | Smallest box that fits is shown, even if the product must be turned | No saved boxes: asks to add one | Seller A uses seller B's product: "not found" |
| FR-009 Delivery cost | Estimates shown, cheapest first | Pincode with 5 digits: error | Not logged in: refused |

- Solve 10 examples by hand first, then check that the app gives the same answers.
- Test the edges: a product that exactly fits, and a weight exactly on a courier's price step.
- When we find a bug, first add a test that shows it, then fix it.

## Git and AI-generated code

- Make small commits with a clear message, such as "Add box form".
- Before committing, read the staged changes and check for secrets, personal details and unrelated files.
- Do not commit AI-generated code that we cannot explain. We read it, run it and test it first.
- Record important choices in [DECISIONS.md](DECISIONS.md) and finished work in [PROGRESS.md](PROGRESS.md).

## Verification

Before each commit, run `npm test`, `npm run lint` and `npm run format:check`. All three must pass. There is no build step.

If documents changed, also check that:

- all links between the documents open;
- requirement IDs match [REQUIREMENTS.md](REQUIREMENTS.md);
- version 1 scope is the same in every document;
- no template brackets or sample project text are left in finished files;
- guesses are marked as assumptions, and planned work is not written as finished.
