# Decision log

We add a new entry for each important decision. If a decision changes, we keep the old entry, mark it "superseded" and link the new one.

| ID | Decision | Status |
|---|---|---|
| D01 | Typed size first, photo measuring in version 2 | Accepted |
| D02 | No courier booking in version 1 | Accepted |
| D03 | Show "not available" instead of a guessed cost | Accepted |
| D04 | Suggest the smallest box that fits and use the cheapest courier for profit | Accepted |
| D05 | Start with three delivery zones | Accepted |
| D06 | Build one web app with Next.js and PostgreSQL | Superseded by D07 |
| D07 | Use Express, plain HTML/CSS/JS and PostgreSQL | Accepted |
| D08 | Build our own login with sessions | Proposed |
| D09 | Start with padding of 10 mm (hard), 30 mm (fragile) and 5 mm (soft) | Accepted |
| D10 | Start with India Post only | Accepted |
| D11 | Add 18% GST to the delivery cost | Accepted |

## D01 — Typed size first, photo measuring in version 2
- Date and owner: 24 December 2026, Sanskriti
- Status: accepted
- Context: the box suggestion (FR-006) needs the product's size. Photo measuring (FR-004) is our special feature, but also the hardest part to build.
- Alternatives:
  1. Build photo measuring in version 1.
  2. Let the seller type the size in version 1 and add photos in version 2.
- Choice and reason: option 2. The box, cost and profit answer works the same way with a typed size, so we can first check if that answer is useful. This is our reasoning. We have not tested photo measuring yet.
- Consequences: version 1 is smaller and safer to finish. The cost is that sellers must measure with a tape, and our special feature comes later.
- Revisit when: a small test measures 18 of 20 box-shaped items within 1 cm on each side (NFR-001), or sellers say that measuring by hand stops them from using NaapLo.

## D02 — No courier booking in version 1
- Date and owner: 24 December 2026, Sanskriti
- Status: accepted
- Context: apps such as Shiprocket already help sellers book couriers. NaapLo's job is to help before booking, by choosing the right box.
- Alternatives:
  1. Build box suggestion and courier booking together.
  2. Build only the box, cost and profit result, and let sellers book where they do now.
- Choice and reason: option 2. Booking would need courier partners, payments and identity checks (FR-023), but it would not show whether our box suggestion is useful.
- Consequences: version 1 stays focused on one problem. The cost is that the seller must use another app or a courier shop to send the parcel.
- Revisit when: sellers use the box suggestion regularly and ask to book from NaapLo.

## D03 — Show "not available" instead of a guessed cost
- Date and owner: 24 December 2026, Sanskriti
- Status: accepted
- Context: version 1 uses courier prices that we enter ourselves, so some routes will have no price (FR-009).
- Alternatives:
  1. Show a rough guess for routes without a price.
  2. Show "not available" and no profit for that courier.
- Choice and reason: option 2. A wrong cost can make a seller lose money on an order, so no answer is safer than a wrong one.
- Consequences: sellers can trust that every cost comes from a saved price. The cost is that some sellers will get no result for their route.
- Revisit when: many estimates show "not available", or we can get live prices from a courier.

## D04 — Suggest the smallest box that fits and use the cheapest courier for profit
- Date and owner: 27 December 2026, Sanskriti
- Status: accepted
- Context: more than one box can fit, and couriers have different prices. The seller needs one clear answer (FR-006, FR-010).
- Alternatives:
  1. Calculate the cost of every box with every courier and suggest the cheapest pair.
  2. Suggest the box with the smallest outside volume, then use the cheapest courier for that box.
- Choice and reason: option 2. It is easier to explain and test. For the same product, a smaller outside size also gives a lower size-based weight.
- Consequences: the seller gets one simple suggestion with a clear reason. The cost is that a small but heavy box could sometimes cost more than a slightly bigger, lighter one. The cheapest courier may also be slower.
- Revisit when: any of our 10 examples solved by hand shows that a different box is cheaper, or sellers say they don't choose the cheapest courier.

## D05 — Start with three delivery zones
- Date and owner: 27 December 2026, Sanskriti
- Status: accepted
- Context: delivery cost depends on the distance between two pincodes, and each courier can divide India into zones differently (FR-009).
- Alternatives:
  1. Copy each courier's full zone list.
  2. Use three zones for all couriers: same city, same state and rest of India.
- Choice and reason: option 2. It needs less data and is enough to test the full journey. We have not compared it with real courier zones yet.
- Consequences: version 1 is quicker to set up. The cost is that some estimates will be less accurate.
- Revisit when: we collect real price lists from two couriers and their zones don't match these three.

## D06 — Build one web app with Next.js and PostgreSQL
- Date and owner: 27 December 2026, Sanskriti
- Status: superseded by [D07](#d07--use-express-plain-htmlcssjs-and-postgresql)
- Context: we have a small team, a ₹0 budget (NFR-011) and an idea that real sellers have not confirmed yet. We need something they can try quickly on a phone.
- Alternatives:
  1. One web app with Next.js, PostgreSQL and Supabase login.
  2. A web app with a separate Python server.
  3. An Android app.
- Choice and reason: option 1. Sellers can open it from a link, and one app in one language is less work to build and explain. It scored highest in our first comparison, but the scores were our judgement and nothing was tested.
- Consequences: we can get feedback sooner and run a demo for free. The cost is that photo measuring may be harder than in Python, and the free plans don't allow us to run a paid product.
- Revisit when: the photo test fails in the browser, we find that we know Python much better than JavaScript, or NaapLo starts earning money.

## D07 — Use Express, plain HTML/CSS/JS and PostgreSQL
- Date and owner: 29 December 2026, Sanskriti
- Status: accepted, replaces D06
- Context: D06 was chosen before we looked at the developer's skills and the 3 January date. The developer wants to understand and explain every part.
- Alternatives:
  1. Express with plain HTML, CSS and JavaScript.
  2. Next.js.
  3. FastAPI in Python with plain HTML, CSS and JavaScript.
- Choice and reason: option 1. Screens and server are separate, so each step can be seen and explained, and there is less to learn in the time we have. The full comparison is in [TECH_STACK.md](TECH_STACK.md). PostgreSQL stays, for the same reasons as before.
- Consequences: the code is easier to explain. The cost is more hand-written code for interactive screens.
- Revisit when: the screens become too complex to manage by hand, or photo measuring needs Python.

## D08 — Build our own login with sessions
- Date and owner: 29 December 2026, Sanskriti to decide
- Status: proposed
- Context: sellers must register, log in and log out (FR-001). Password reset (FR-028) comes after the first release.
- Alternatives:
  1. Our own login, with password hashes and sessions in PostgreSQL.
  2. Supabase Auth.
- Suggested choice and reason: option 1. Every step can be explained, and no email service is needed yet.
- Consequences: we are responsible for doing it safely and must build password reset ourselves.
- Decide before: building FR-001.

## D09 — Starting padding for each product type
- Date and owner: 30 December 2026, Sanskriti
- Status: accepted as a starting point
- Context: the box suggestion (FR-006) needs padding, but we found no real data for it.
- Alternatives:
  1. Wait for real numbers from sellers.
  2. Start with guesses: 10 mm hard, 30 mm fragile and 5 mm soft, on each side.
- Choice and reason: option 2. Padding is given to the rule as a value, so we can change it later without changing the rule.
- Consequences: we can build now, but a suggested box may be too tight or too big.
- Revisit when: a seller tells us how they pack.

## D10 — Start with India Post only
- Date and owner: 30 December 2026, Sanskriti
- Status: accepted
- Context: we planned two couriers, but found official public prices only for India Post.
- Alternatives:
  1. Use rough prices for private couriers from other websites.
  2. Start with India Post and add a second courier later.
- Choice and reason: option 2. A rough price could give a wrong profit, which goes against D03.
- Consequences: every price has an official source, but sellers cannot compare couriers yet. India Post's separate "Zone/Metro" price is not used, because its page does not say which routes it covers, so some costs may be too high.
- Revisit when: we get a real price list from a second courier.

## D11 — Add 18% GST to the delivery cost
- Date and owner: 30 December 2026, Sanskriti
- Status: accepted as an assumption
- Context: India Post's prices do not include GST, and its page does not give the rate.
- Alternatives:
  1. Show the price without GST.
  2. Add 18%, the rate given on other websites.
- Choice and reason: option 2. Without GST, the profit would look too high.
- Consequences: the cost is closer to the real bill, but wrong if the rate is different.
- Revisit when: we check the rate on a real parcel receipt.
