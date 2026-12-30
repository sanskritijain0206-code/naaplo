# Requirements

This document says what NaapLo must do. How it will work is in [ARCHITECTURE.md](ARCHITECTURE.md), and the build order is in [ROADMAP.md](ROADMAP.md).

## Problem statement

Home sellers who send products to other cities need to choose a box for each parcel. Couriers can charge for the size of the box as well as its weight, so a box that is too big can cost more and reduce the seller's profit.

- **Today (assumption):** sellers guess the box, or let the courier shop decide.
- **What should change:** before sending, the seller knows which of their boxes fits, what delivery may cost and how much profit is left.

## Target users

Home sellers who regularly send products such as candles, mugs and gift hampers to other cities by courier.

We know of one home seller of chocolate bouquets and hampers who gets about 15 to 20 orders in a usual month, and 6 or 7 in a slow one. We have not interviewed any seller yet.

## User roles

| Role | Can read | Can change |
|---|---|---|
| Seller | Only their own boxes, products and parcels, and courier estimates | Only their own boxes, products and parcels |
| Admin | Courier prices, rules, zones and padding | Courier prices, rules, zones and padding |
| Not logged in | Only the register and login pages | Nothing |

Courier companies and buyers do not use version 1.

**How we will test it:** log in as seller A and try to open seller B's records, open the admin page as a seller (once that page exists), and open a private page without logging in. Each one must be refused.

## Functional requirements

Priorities use MoSCoW. Each requirement has its acceptance criteria and a failure case.

### Must have (version 1)

- **FR-001:** As a home seller, I want to register, log in and log out so that only I can open my account.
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

### Should have (soon after the first release)

- **FR-027:** As a home seller, I want to edit and delete my boxes and products so that my lists stay correct.
  - Given I have a saved box or product, when I edit or delete it, then my list shows the change and past parcels stay the same.
  - Failure case: an invalid edit is rejected and the old details stay.

- **FR-026:** As a home seller, I want to save a parcel so that I can see it again later.
  - Given I have a finished result, when I save the parcel, then it appears in my past parcels once.
  - Failure case: if saving fails, my details stay and trying again makes no duplicate.

- **FR-012:** As a home seller, I want to view my past parcels so that I can look up what I sent.
  - Given I have saved parcels, when I open the list, then I see only my own parcels.
  - Failure case: if there are none, it says so. Another seller's parcel cannot be opened.

- **FR-008:** As a home seller, I want to choose a different box from the one suggested so that the final choice is mine.
  - Given I have a suggestion, when I pick another saved box, then the cost and profit update.
  - Failure case: if the box is too small, I see a warning.

- **FR-014:** As an admin, I want to update courier prices, size-weight rules and zones so that estimates stay correct.
  - Given I am logged in as admin, when I save a new price, then new estimates use it and show the new update date.
  - Failure case: an invalid price is rejected and the old one stays. A seller cannot open this page.

- **FR-028:** As a home seller, I want to reset a forgotten password so that I can get back into my account.
  - Given I have an account, when I ask for a reset, then I get an email link and can set a new password.
  - Failure case: an expired or used link is refused, and my old password stays.

### Could have (only if time allows)

- **FR-015:** As an admin, I want to set the padding for each product type so that suggestions protect the product.
  - Given I am logged in as admin, when I save a new padding value, then new suggestions use it.
  - Failure case: a negative value is rejected and the old one stays.

- **FR-022:** As a home seller, I want to see a GST reminder for orders to another state so that I remember to check the rules.
  - Given my state and the buyer's state are different, when I see the result, then a GST reminder is shown.
  - Failure case: if the state is not known, a general reminder is shown.

### Won't have in version 1

**Planned for version 2**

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

**Later**

- **FR-017:** As a buyer, I want to check the delivery price from a seller's link so that I know the cost before I order.
  - Given the seller has shared a product link, when I enter my pincode and quantity, then I see the estimated delivery price without logging in.
  - Failure case: a wrong pincode shows an error. The seller's private details are never shown.

- **FR-023:** As a home seller, I want to verify my identity with PAN or Aadhaar so that I can book a courier when booking is added.
  - Given courier booking exists, when my check is successful, then I am marked as verified.
  - Failure case: if the check fails, booking stays locked.

## Business rules

| ID | Rule |
|---|---|
| BR-01 | A product fits a box only if its size, with padding on every side, is not bigger than the box's inside size. The product may be turned |
| BR-02 | From the boxes that fit, the one with the smallest outside volume is suggested |
| BR-03 | Total weight = product weight + box weight + padding weight |
| BR-04 | Size-based weight = outside length × width × height ÷ the courier's divisor |
| BR-05 | Billed weight = the higher of total weight and size-based weight, rounded up to the courier's next price step |
| BR-06 | Delivery cost depends on the courier, the zone and the billed weight. The zones are same city, same state and rest of India |
| BR-07 | Profit = selling price − product cost − packing cost − delivery cost, using the cheapest courier |
| BR-08 | Saving = cost in the next bigger box that fits − cost in the suggested box, for the same courier |
| BR-09 | If a price or rule is missing, NaapLo shows "not available" and never guesses |
| BR-10 | A seller can see and change only their own data |

## Non-functional requirements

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
| NFR-011 | Running cost is ₹0 a month while building and testing. We pay only when real use needs it | Version 1 use | Check the hosting bill |
| NFR-012 | We collect only needed data, explain why, and share it only when the law requires | Every form field | Review each field and its reason |

## Assumptions

- Sellers often guess the box size.
- They have paid extra because of a bigger box.
- They know, or can measure, their product and box sizes.
- They would use a web app for this.
- Three zones are close enough to real courier zones for a first estimate.

None of these are confirmed yet.

## Constraints

- One developer, with 5 to 6 hours a day.
- Version 1 target date: 3 January 2027.
- ₹0 a month while building and testing.
- The developer must understand and be able to explain all the code.
- Courier prices are entered by us. There is no live connection to courier companies.

## Out of scope for version 1

Everything under "Won't have in version 1", and also courier booking, payments, live tracking and a mobile app.

- **Photo measuring** waits because it is the hardest part. We first check that the box and cost answer is useful with typed sizes.
- **Several products in one order:** until then, the seller types the size and weight of everything packed together.
- **Admin page:** until FR-014 and FR-015 are built, we load prices and padding ourselves.

## Open questions

1. Do real sellers guess the box size, and have they paid extra because of it?
2. Which second courier do we add after India Post (D10), and what are its real prices and rules?
3. How much padding does each product type really need? We start with guesses (D09).
4. Why would a seller come back once they know the right box for a product?

## Confirmed and suggested

| Confirmed by Sanskriti | Suggested, not confirmed yet |
|---|---|
| The problem, the name NaapLo and the target user | Password reset (FR-028) moves out of the first release |
| The Must have list, apart from the password reset change | FR-015 and FR-022 are Could have |
| Photo measuring comes in version 2 | The rest of the version 2 list |
| Three zones, and profit from the cheapest courier | |
| The budget rule and the 3 January target | |
