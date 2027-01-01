# NaapLo

NaapLo helps small home sellers pack each parcel in the right box, so they don't pay extra for delivery.

**Who faces the problem?** Home sellers who send products such as candles, mugs and gift hampers to other cities by courier.

**What happens today?** We believe many sellers choose a box by guessing. Couriers can charge for the size of a box as well as its weight, so a box that is too big can cost more and reduce the seller's profit.

**What should change?** Before sending a parcel, the seller should know which of their boxes fits, what delivery may cost, and how much profit is left.

**How will we check this?** We will compare the estimated delivery cost of the box a seller would normally pick with the cost of the box NaapLo suggests.

**Still to verify:** We have not yet confirmed with real sellers that they guess the box size or have paid extra because of it. We plan to ask 1 or 2 sellers about their last parcel.

## Start here

1. Read the [requirements](docs/REQUIREMENTS.md) to see what NaapLo must do, and the [roadmap](docs/ROADMAP.md) to see what comes first.
2. See the [technologies](docs/TECH_STACK.md) we compared, the [architecture](docs/ARCHITECTURE.md) and our [coding practices](docs/BEST_PRACTICES.md).
3. If you use an AI assistant, read the [AI context](AI_CONTEXT.md) and [agent instructions](AGENTS.md) first.
4. Check the [decisions](docs/DECISIONS.md) for why we chose something, and the [progress](docs/PROGRESS.md) for what is finished.

## Project status

- **Working now, with tests:** the rules for the right box, billed weight, delivery cost (India Post, up to 5 kg), profit and saving.
- **Not built yet:** login, database, screens and hosting. The web page only shows that the server is running.
- **Assumptions:** the padding sizes and the 18% GST rate. See D09 and D11 in the [decisions](docs/DECISIONS.md).

| File | Its job |
|---|---|
| [box.js](src/calculation/box.js) | Finds the smallest box that fits |
| [weight.js](src/calculation/weight.js) | Finds the billed weight and price |
| [profit.js](src/calculation/profit.js) | Adds GST, then finds profit and saving |
| [estimate.js](src/calculation/estimate.js) | Joins the three rules into one answer |
| [india-post.json](src/data/india-post.json) | Official prices, with their source and date |

- **Version 1 (planned):** the seller types the product's size and weight, then gets a box suggestion, estimated delivery cost and profit.
- **Version 2 (planned):** the seller gets the product's size from two photos.

## Run it on your computer

You need Node.js 22.13 or newer.

| Command | What it does |
|---|---|
| `npm install` | Installs the packages (needed once, and after they change) |
| `npm run dev` | Starts the app at http://localhost:3000 and restarts it when server code changes |
| `npm test` | Runs the tests |
| `npm run lint` | Looks for likely mistakes |
| `npm run format:check` | Checks the layout. `npm run format` fixes it |

To use a different port, run `PORT=4000 npm run dev`.
