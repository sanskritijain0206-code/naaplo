# Requirements

## Problem

Home sellers who send products to other cities need to choose a box for each parcel. Couriers can charge for the size of the box as well as its weight, so a box that is too big can cost more and reduce the seller's profit.

- **Current workaround (assumption):** sellers guess the box, or let the courier shop decide.
- **How often (assumption):** every time they pack a parcel. We don't know yet how many of their orders go to other cities.
- **Impact (to be measured):** the extra delivery cost paid because of a bigger box.

**What we have observed:** we know of one home seller of chocolate bouquets and hampers who gets about 15 to 20 orders in a usual month, and 6 or 7 in a slow one. We have not interviewed them.

**What we still assume:** sellers often guess the box, they have paid extra because of it, and they would use an app for this. We plan to ask 1 or 2 sellers about their last parcel.

## Functional requirements

### Version 1: Must have

- **FR-001:** As a home seller, I want to register, log in, log out and reset my password so that only I can open my account.
  - Given I have an account, when I log in with the correct password, then my own account opens.
  - Failure case: a wrong password shows a clear error and gives no access.

- **FR-002:** As a home seller, I want to save a box with its inside size, outside size and empty weight so that NaapLo can suggest boxes I really own.
  - Given I am logged in, when I save a box with all its details, then it appears in my box list.
  - Failure case: a missing, zero or negative value shows an error and the box is not saved.

- **FR-003:** As a home seller, I want to add a product with its weight and type (hard, fragile or soft) so that the right padding and weight are used.
  - Given I am logged in, when I save a product with its weight and type, then it appears in my product list.
  - Failure case: a missing weight shows an error, saves nothing and keeps the details I typed.

- **FR-005:** As a home seller, I want to type or correct the product's length, width and height so that the box suggestion uses the right size.
  - Given I have a product, when I enter a new size, then the next suggestion uses that size.
  - Failure case: a zero or negative size is rejected with an error.

- **FR-006:** As a home seller, I want to get a box suggestion with the reason for it so that I don't have to guess.
  - Given I have saved boxes and a product with its size and type, when I ask for a box, then I see the smallest saved box that fits the product with padding, even if the product must be turned, and the reason.
  - Failure case: if I have no saved boxes, I am asked to add one.

- **FR-007:** As a home seller, I want to know when none of my boxes fit so that I don't damage the product or buy the wrong box.
  - Given the product with padding is bigger than every saved box, when I ask for a box, then I see "no box fits" and the minimum inside size I need.
  - Failure case: a box that is too small is never suggested.

- **FR-009:** As a home seller, I want to see the estimated delivery cost from each courier for the buyer's pincode so that I can compare before sending.
  - Given my pickup pincode, a box and the total weight are saved, when I enter the buyer's pincode, then I see the estimates for that delivery zone, cheapest first, and whether GST and cash-on-delivery fees are included.
  - Failure case: if we have no price for that route, it says "not available" and shows no guessed cost.

- **FR-010:** As a home seller, I want to see my estimated profit or loss so that I know if the order is worth it.
  - Given the delivery cost and my prices are known, when I open the result, then I see selling price minus product, packing and delivery cost.
  - Failure case: if there is no delivery cost, no profit is shown.

- **FR-018:** As a home seller, I want to save my pickup pincode so that I don't type it for every parcel.
  - Given I am logged in, when I save a 6-digit pincode, then every new estimate uses it.
  - Failure case: a pincode that is not 6 digits shows an error and is not saved.

- **FR-019:** As a home seller, I want to enter the selling price, product cost and packing cost so that my profit can be calculated.
  - Given I have a product, when I save these three amounts, then they are used in the profit result.
  - Failure case: a missing or negative amount shows an error.

- **FR-020:** As a home seller, I want to have the box and padding weight added to the product weight so that the estimate is not too low.
  - Given a box is chosen and its empty weight is saved, when I see the result, then I see the total weight, with a warning if the added weight crosses a courier price step.
  - Failure case: if the box weight is missing, I am asked for it.

- **FR-024:** As a home seller, I want to see the billed weight so that I understand why the courier charges that amount.
  - Given the box's outside size, the total weight and the courier's rule are known, when I see an estimate, then I see the real weight, the size-based weight and which one is charged.
  - Failure case: if the courier's rule is missing, no cost is shown for that courier.

- **FR-025:** As a home seller, I want to see what I save compared with a bigger box I own so that I can see why box size matters.
  - Given at least two of my boxes fit the product, when I see the result, then I see both estimated costs and the difference.
  - Failure case: if only one box fits, no saving is shown. If the costs are the same, it says ₹0.

### Version 1: Should have, if time allows

- **FR-008:** As a home seller, I want to choose a different box from the one suggested so that the final choice is mine.
  - Given I have a suggestion, when I pick another saved box, then the cost and profit update.
  - Failure case: if the box is too small, I see a warning.

- **FR-012:** As a home seller, I want to view my past parcels so that I can look up what I sent.
  - Given I have saved parcels, when I open the list, then I see only my own parcels.
  - Failure case: if there are none, it says so. Another seller's parcel cannot be opened.

- **FR-014:** As an admin, I want to update courier prices, size-weight rules and zones so that estimates stay correct.
  - Given I am logged in as admin, when I save a new price, then new estimates use it and show the new update date.
  - Failure case: an invalid price is rejected and the old one stays. A seller cannot open this page.

- **FR-015:** As an admin, I want to set the padding for each product type so that suggestions protect the product.
  - Given I am logged in as admin, when I save a new padding value, then new suggestions use it.
  - Failure case: a negative value is rejected and the old one stays.

- **FR-022:** As a home seller, I want to see a GST reminder for orders to another state so that I remember to check the rules.
  - Given my state and the buyer's state are different, when I see the result, then a GST reminder is shown.
  - Failure case: if the state is not known, a general reminder is shown.

- **FR-026:** As a home seller, I want to save a parcel so that I can see it again later.
  - Given I have a finished result, when I save the parcel, then it appears in my past parcels once.
  - Failure case: if saving fails, my details stay and trying again makes no duplicate.

- **FR-027:** As a home seller, I want to edit and delete my boxes and products so that my lists stay correct.
  - Given I have a saved box or product, when I edit or delete it, then my list shows the change and past parcels stay the same.
  - Failure case: an invalid edit is rejected and the old details stay.

### Version 2

- **FR-004:** As a home seller, I want to get a product's size from two photos with a printed marker so that I don't have to measure by hand.
  - Given the product is box-shaped and the marker is beside it, when I take a photo from the top and one from the side, then I see length, width and height, and can correct them.
  - Failure case: an unclear photo or missing marker asks for a new photo or a typed size.

- **FR-011:** As a home seller, I want to save photos of the packed box so that I have proof if there is a dispute.
  - Given I have a saved parcel, when I add photos, then they appear with that parcel.
  - Failure case: if the upload fails, I see an error and the parcel stays.

- **FR-013:** As a home seller, I want to enter what the courier finally charged so that I see my real profit.
  - Given I have a saved parcel, when I enter the final charge, then I see the real profit beside the estimate.
  - Failure case: a blank or negative amount shows an error.

- **FR-016:** As an admin, I want to compare estimated and actual charges so that we can improve the estimates.
  - Given sellers have entered final charges, when I open the comparison, then I see the differences without sellers' personal details.
  - Failure case: parcels without a final charge are left out.

- **FR-021:** As a home seller, I want to add several products to one order so that I can pack them together.
  - Given I have more than one product, when I add them to one order, then I see one box for all of them and confirm that they fit.
  - Failure case: if they don't fit in any saved box, it says so.

### Later

- **FR-017:** As a buyer, I want to check the delivery price from a seller's link so that I know the cost before I order.
  - Given the seller has shared a product link, when I enter my pincode and quantity, then I see the estimated delivery price without logging in.
  - Failure case: a wrong pincode shows an error. The seller's private details are never shown.

- **FR-023:** As a home seller, I want to verify my identity with PAN or Aadhaar so that I can book a courier when booking is added.
  - Given courier booking exists, when my check is successful, then I am marked as verified.
  - Failure case: if the check fails, booking stays locked.

## Quality and access

| ID | Metric and target | Workload | How we measure it |
|---|---|---|---|
| NFR-001 | Version 2: photo size is within 1 cm on each side for 18 of 20 items | 20 box-shaped items | Compare with a tape |
| NFR-002 | Version 2: an unclear photo never gives a guessed size | 10 blurry, dark or marker-free photos | Check that each one asks for a new photo or typed size |
| NFR-003 | Every cost says "estimated" and shows the price update date | Every screen that shows a cost | Check each screen |
| NFR-004 | 95 of 100 box and cost results appear within 1 second. Version 2: photo measuring takes up to 10 seconds | 20 sellers at once | Timed load test |
| NFR-005 | 4 of 5 new sellers finish their first parcel within 3 minutes without help | 5 first-time users | Watch and time them |
| NFR-006 | No seller can see another seller's data | Two test accounts, A and B | Log in as A and try to open B's box, product and parcel |
| NFR-007 | A failed save keeps the typed details, and trying again makes no duplicate | Each form that saves data | Turn off the internet while saving, then retry |
| NFR-008 | The full journey works on a small phone and a laptop | One phone and one laptop screen size | Complete the journey on both |
| NFR-009 | Prices, rules, zones and padding change without editing code | One change of each | Change the value and check the next result |
| NFR-010 | Supports 100 registered sellers with 20 using it at once | Sample data for 100 sellers | Load test |
| NFR-011 | Running cost is ₹0 a month (proposed) | Version 1 use | Check the hosting bill |
| NFR-012 | We collect only needed data, explain why, and share it only when the law requires | Every form field | Review each field and its reason |

**Access**

| Who | Can read | Can change |
|---|---|---|
| Seller | Only their own boxes, products and parcels, and courier estimates | Only their own boxes, products and parcels |
| Admin | Courier prices, rules, zones and padding. Charge comparisons without personal details | Courier prices, rules, zones and padding |
| Not logged in | Nothing in version 1 | Nothing |

**How we will test it:** log in as seller A and try to open seller B's records, open the admin page as a seller, and open a private page without logging in. Each one must be refused.

## Scope

**Required for v1:** FR-001, FR-002, FR-003, FR-005, FR-006, FR-007, FR-009, FR-010, FR-018, FR-019, FR-020, FR-024 and FR-025.

Together they make one complete journey: log in, save boxes and pickup pincode, enter a product, get the right box, see the billed weight and cost, then see the saving and profit.

**If time allows in v1:** FR-008, FR-012, FR-014, FR-015, FR-022, FR-026 and FR-027. FR-012 needs FR-026. Until FR-014 and FR-015 are built, we load prices and padding ourselves.

**Deferred:**

| Item | Reason |
|---|---|
| FR-004 Photo measuring | It is the hardest part. We first check that the box and cost answer is useful with typed sizes |
| FR-011 Packed box photos | Useful for disputes, but not needed to choose a box |
| FR-013 and FR-016 Final charges | They need real parcels first |
| FR-021 Several products in one order | Until then, the seller types the size and weight of everything packed together |
| FR-017 Buyer link | Sellers must find the estimates useful first |
| FR-023 PAN/Aadhaar check | Only needed if we add courier booking |

**Not planned for v1:** payments, courier booking and live tracking.