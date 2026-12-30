# Project context

- **Users and problem:** home sellers who courier products to other cities may pay extra for delivery because their box is too big. We have not confirmed this with real sellers yet.
- **First release:** log in → save boxes and pickup pincode → enter a product → get the right box → see billed weight and cost → see saving and profit.
- **Approved technologies:** Node.js with Express, plain HTML/CSS/JavaScript screens, and PostgreSQL. Our own login is proposed, not accepted. See D07 and D08 in [decisions](docs/DECISIONS.md) and the comparison in [technology choices](docs/TECH_STACK.md).
- **Current task:** the box, cost and profit rules work separately. Next, join them into one answer and check it with 10 examples solved by hand.
- **Out of scope for version 1:** photo measuring, packed box photos, final courier charges, several products in one order, buyer price link, courier booking, password reset, PAN/Aadhaar check, payments and live tracking.
- **Open questions:**
  - Do real sellers guess the box size, and have they paid extra because of it?
  - What are the real prices, size rules and zones of a second courier?

Read [progress](docs/PROGRESS.md) and [requirements](docs/REQUIREMENTS.md). Before editing, restate the task and flag missing information. Refresh this brief when priorities change.
