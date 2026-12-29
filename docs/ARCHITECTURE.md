# Architecture and data

This is the planned design. [PROGRESS.md](PROGRESS.md) says what is really built. Technologies are compared in [TECH_STACK.md](TECH_STACK.md).

## Main parts

```mermaid
flowchart LR
  S[Seller's browser<br/>HTML, CSS, JavaScript] -->|request| R[Express routes<br/>login, checks, permission]
  R --> C[Calculation<br/>box, cost, profit]
  R --> Q[Database code<br/>SQL queries]
  Q --> D[(PostgreSQL)]
  R -->|answer| S
```

| Part | Its job | It must not |
|---|---|---|
| Browser screens | Show forms and results, and keep typed details after an error | Calculate costs or decide who may see data |
| Express routes | Check login, permission and input, then call the other parts and send the answer | Contain box or cost rules |
| Calculation | Take plain values and return the box, billed weight, cost and profit | Know about Express, the screens or the database |
| Database code | Read and save records, always for one seller | Decide what the seller sees |
| PostgreSQL | Keep the data and refuse broken links or invalid values | Contain passwords in readable form |

The modules inside these parts are listed in [BEST_PRACTICES.md](BEST_PRACTICES.md#naming-and-modules).

## User journey

**Actor and goal:** a home seller wants to pick the right box for one parcel and know the delivery cost and profit before sending it.

1. **Set up once:** log in, save the pickup pincode and add boxes with inside size, outside size and empty weight.
2. **Add the product:** enter its size, weight, type (hard, fragile or soft), selling price, product cost and packing cost.
3. **Ask for a result:** choose the product and enter the buyer's pincode.
4. **Confirmation:** see the suggested box and reason, billed weight, estimated cost per courier, profit, and saving against a bigger box.
5. **Later follow-up (if time allows):** save the parcel and open it again from past parcels.

### When something goes wrong

| Problem | What the seller sees | How they continue |
|---|---|---|
| No saved box fits | "No box fits" and the minimum inside size needed | Add a bigger box and ask again |
| No price for that route | "Not available" for that courier, with no guessed cost or profit | Check the pincode or use another courier's estimate |
| A detail is missing or wrong | An error beside that field. Typed details stay | Correct it and ask again |
| Internet fails while saving | "Not saved yet". Typed details stay | Try again. No duplicate is made |
| Login has expired | A request to log in again | Log in and repeat the step |

## Request path

Example: the seller asks for a box and cost result.

1. **Client:** the New Parcel screen takes the product and the buyer's pincode. While waiting, it shows "Calculating" and turns off the button. If there is an error, it keeps the typed details.
2. **API:** `POST /estimates` receives the product ID and buyer's pincode.
   - **Identity:** the seller comes from the login session, never from an ID typed in the request.
   - **Permission:** the product must belong to that seller.
   - **Validation:** the pincode has 6 digits, and all needed sizes, weights and amounts are present.
3. **Storage:** it reads the seller's pickup pincode, boxes and product, then the padding, courier rules, zones and prices. An estimate saves nothing.
4. **Response:** it returns the box, reason, weights, costs, profit, saving and price update date.
   - **Failure:** wrong input, not logged in, record not found and server error each give a clear message. Another seller's product is shown as "not found".
   - **Retry:** asking again is safe because nothing was saved.

### How the result is calculated

1. Add padding to both sides of the product's length, width and height.
2. Sort the product's three sizes and each box's three inside sizes from big to small, then compare them. This checks if the product fits when turned.
3. From the boxes that fit, suggest the one with the smallest outside volume.
4. Total weight = product weight + box weight + padding weight.
5. Size-based weight = outside length × width × height ÷ the courier's divisor.
6. Billed weight = the higher of total weight and size-based weight, rounded up to the courier's next price step.
7. Find the delivery zone from both pincodes, then the price for that courier, zone and billed weight.
8. Profit = selling price − product cost − packing cost − delivery cost. We use the cheapest courier and show which one it is.
9. Saving = cost in the next bigger box that fits − cost in the suggested box, for the same courier.

The calculation stays on the server, separate from the screens, so we can test it against examples solved by hand.

## Data model

| Entity | Primary key | Foreign keys | Constraints |
|---|---|---|---|
| users | user_id | None | Email required and unique. Only a salted hash of the password is saved, never the password. Role is seller or admin. Pickup pincode has 6 digits |
| sessions | session_id | user_id → users | Holds only a hash of the random session ID given to the browser. End time required. Deleted on logout |
| boxes | box_id | seller_id → users | Name, inside size, outside size and empty weight required and above 0. Outside size is not smaller than inside size |
| products | product_id | seller_id → users, type_id → product_types | Name, size and weight required and above 0. Selling price, product cost and packing cost are 0 or more |
| product_types | type_id | None | Name unique (hard, fragile, soft). Padding thickness and weight are 0 or more |
| couriers | courier_id | None | Name unique. Divisor above 0. Says if GST and cash-on-delivery fees are included |
| pincode_areas | pincode | None | 6 digits. City and state required |
| courier_rates | rate_id | courier_id → couriers | Zone, maximum weight, price and start date required. The same courier, zone, weight and start date cannot repeat |
| parcels (if time allows) | parcel_id | seller_id → users, box_id → boxes, product_id → products | Buyer pincode, chosen box, weights, costs and profit are copied here. Seller and request key together are unique |
| parcel_estimates (if time allows) | estimate_id | parcel_id → parcels, courier_id → couriers | One row per courier per parcel. Billed weight, price and price date required |

Sizes are stored in millimetres, weights in grams and money in paise, all as whole numbers, to avoid rounding mistakes.

### Relationships

- One seller has many boxes, products, parcels and login sessions.
- One product type is used by many products.
- One courier has many rates.
- One parcel has many courier estimates.

### Saving together (one transaction)

When a seller saves a parcel, the parcel and all its courier estimates are saved together. If any part fails, nothing is saved. The app sends the same request key on a retry, so the same parcel cannot be saved twice.

### Changes at the same time

- **The same box or product is edited in two tabs:** the second save is refused if the record changed after it was opened, and the seller is asked to reload.
- **A price changes during an estimate:** one estimate reads all its prices together, so old and new prices are not mixed. A new price is added with a new start date.
- **A box or product is deleted later:** it is hidden from the seller's list, not erased, so past parcels stay the same.

## Risks

| Risk | What we do |
|---|---|
| Courier prices or rules are missing or old | Show "not available", and show the price date on every cost |
| Our own login has a mistake (D08 is still proposed) | Use Node.js's built-in password hashing, and test wrong passwords, expired sessions and seller A opening seller B's data |
| The free database is paused before a demo | Open the app the day before and check it |
| The calculation is wrong but looks right | Compare it with 10 examples solved by hand before building screens |
| Time runs out before 3 January | Cut looks first, never the calculation or the permission checks |

## What we left out to keep it simple

- No separate frontend app or second server.
- No cache, message queue or background jobs.
- No admin page in the first release. We load prices and padding ourselves.

## Still to check

- Real courier divisors, price steps and zones. We assume three zones: same city, same state and rest of India.
- Padding thickness and weight for each product type. The 10 hand-solved examples need these too.
- Where the list that links each pincode to its city and state will come from.
- How to stop a box or product being saved twice when the seller tries again (NFR-007).
- What to show if the bigger box costs less, because the saving would then be below zero.
- Whether sellers agree that the smallest box that fits is the one they would really use.
