# Roadmap

A box is ticked only when the work is really finished. The target for the first release is 3 January 2027.

## Foundation

- [x] Agree on the user, requirements and version 1 scope.
- [x] Write the first draft of the data design.
- [x] Compare technologies and choose the frontend, backend and database.
- [x] Set up an empty app that starts and passes a health check.
- [ ] Ask 1 or 2 home sellers about their last parcel.
- [ ] Collect price lists and size rules from two couriers, with the date.
- [ ] Solve 10 examples by hand: box, billed weight, cost and profit.
- [ ] Ask a friend to read the documents and explain NaapLo back to us.
- [ ] Commit all ten reviewed Markdown files and verify the commit.

## First release (version 1)

**Goal:** a home seller finds the right box for one parcel and sees the delivery cost and profit before sending it.

**Smallest complete journey:** log in → save boxes and pickup pincode → enter a product → get the right box → see billed weight and cost → see saving and profit.

We build it in this order, so each step can be checked before the next:

| Step | What we build | Requirements | Done when |
|---|---|---|---|
| 1 | Box suggestion, billed weight, cost and profit calculation, without screens | FR-006, FR-007, FR-009, FR-010, FR-020, FR-024, FR-025 | All 10 examples match our hand answers |
| 2 | Accounts and pickup pincode | FR-001, FR-018 | A seller can log in, and cannot open another seller's data |
| 3 | Boxes and products | FR-002, FR-003, FR-005, FR-019 | Correct details are saved and wrong ones show an error |
| 4 | Result screen that joins everything | All of the above | The full journey works on a phone and a laptop |

### Demonstration that proves it works

1. Log in as a seller and save two boxes, one small and one big.
2. Add a product that fits in both.
3. Enter a buyer's pincode in another city.
4. NaapLo suggests the small box and shows the billed weight, estimated cost, saving and profit.
5. Compare the answer with the one solved by hand.
6. Add a product that is too big and show "no box fits" with the size needed.
7. Enter a pincode we have no price for and show "not available", with no guessed cost.
8. Log in as a second seller and show that the first seller's boxes cannot be seen.

### If time allows

These are not promised for 3 January. Build them in this order, only after the main journey works and Sanskriti asks:

1. FR-027: edit and delete boxes and products.
2. FR-026 and FR-012: save a parcel and view past parcels.
3. FR-008: choose a different box.
4. FR-014 and FR-015: admin updates prices and padding.
5. FR-028: reset a forgotten password.
6. FR-022: GST reminder.

## Later versions

### Version 2

| Feature | Benefit to the seller | Evidence needed first |
|---|---|---|
| FR-004 Measure the product from two photos | No need to measure by hand | A small test gets 18 of 20 box-shaped items within 1 cm on each side |
| FR-011 Photos of the packed box | Proof if there is a dispute with the courier | Sellers say they have had disputes about size or weight |
| FR-013 Enter the final courier charge | See the real profit | Sellers are saving parcels in NaapLo |
| FR-016 Compare estimated and real charges | Better estimates over time | Enough sellers have entered final charges |
| FR-021 Several products in one order | One box for the whole order | Sellers say they often pack different products together |

### Future

| Feature | Benefit | Evidence needed first |
|---|---|---|
| FR-017 Delivery price link for buyers | The buyer knows the delivery cost before ordering | Sellers trust the estimates and say buyers often ask for this |
| Courier booking, with FR-023 identity check | Choose the box and book in one place | Sellers use the box suggestion regularly and ask to book, and a courier partner agrees |

## When we change this plan

- If sellers tell us that box size is not a real problem, we stop and look at the problem again before building more.
- If the 10 examples show that the smallest box is not always the cheapest, we review D04.
- If real courier zones don't match our three zones, we review D05.

The reasons behind these choices are in [DECISIONS.md](DECISIONS.md), and finished work is in [PROGRESS.md](PROGRESS.md).
