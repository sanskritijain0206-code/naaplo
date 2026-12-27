# Project context

- **Users and problem:** home sellers who courier products to other cities may pay extra for delivery because their box is too big. We have not confirmed this with real sellers yet.
- **First release:** log in → save boxes and pickup pincode → enter a product → get the right box → see billed weight and cost → see saving and profit.
- **Approved technologies:** none yet. Proposed: one web app with Next.js (JavaScript), and PostgreSQL and login from Supabase. See D06 in [decisions](docs/DECISIONS.md) and the comparison in [technology choices](docs/TECH_STACK.md).
- **Current task:** review the project documents for contradictions. Do not implement features.
- **Out of scope for version 1:** photo measuring, packed box photos, final courier charges, several products in one order, buyer price link, courier booking, PAN/Aadhaar check, payments and live tracking.
- **Open questions:**
  - Should D04 (smallest box and cheapest courier), D05 (three zones) and D06 (technology) be accepted?
  - Do real sellers guess the box size, and have they paid extra because of it?
  - What are the real prices, size rules and zones of two couriers?

Read [progress](docs/PROGRESS.md) and [requirements](docs/REQUIREMENTS.md). Before editing, restate the task and flag missing information. Refresh this brief when priorities change.