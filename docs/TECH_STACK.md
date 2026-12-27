# Technology choices

These choices are accepted for version 1, but nothing is built or tested yet.

**How we decided:** NaapLo is a small team with no budget and an idea that is not proven yet. So the best technology is the one that lets us learn from real sellers quickly and cheaply, and does not trap us later. We are not choosing for lakhs of users. Version 1 needs to support only 100 sellers, with 20 using it at once (NFR-010).

| Layer | Requirement | Options | Choice | Trade-off |
|---|---|---|---|---|
| Frontend | Sellers open it on a phone, without help (NFR-005, NFR-008) | Web app (Next.js) vs Android app (Flutter) | Web app | No app store presence, and less control over the camera |
| Backend | Box, cost and profit rules run on the server. Sellers see only their own data (NFR-006) | Server part of Next.js vs separate Python server (FastAPI) | Server part of Next.js | Python has stronger tools for photo measuring |
| Database | Sellers, boxes, products and prices are linked, and must be saved together correctly | PostgreSQL vs MongoDB | PostgreSQL | Tables must be planned first, and changes need care |
| Login | Register, log in and reset password safely (FR-001) | Supabase Auth vs writing our own | Supabase Auth | We depend on another company |
| Hosting | ₹0 a month for version 1 (NFR-011) | Vercel and Supabase free plans vs renting a server | Free plans | Limits on use, and we must pay once we earn money |
| Photo measuring | Version 2 only (FR-004) | Build now vs test later | Defer | Our special feature comes later |
| AI, mobile app, payments, live courier prices | Not needed to prove the idea | Add now vs do without | Do without | Some features have to wait |

The language is JavaScript for both the screens and the server.

## Why this makes sense for a startup

1. **Faster feedback:** a web app opens from a link. We can send it to an Instagram seller, and they can try it without installing anything.
2. **One app, one language:** one small team can build, fix and explain it. Two separate servers would mean more work before the first seller uses it.
3. **Money is spent only after proof:** free plans are enough for a demo. We pay when sellers do.
4. **Our real value stays with us:** the box, billed weight and profit calculation is our own plain code, separate from Next.js and Supabase. If we change tools, we keep it.
5. **We can leave:** PostgreSQL is offered by many companies, so we can move our data if Supabase becomes costly.

## Scores

Scores are from 1 (poor) to 5 (very good). They are our own judgement, not test results. Total = weight × score, added up, out of 500.

**Frontend and backend**

| What matters | Weight | Web app | Android app | Next.js server | Python server |
|---|---|---|---|---|---|
| Speed to a first working version | 30% | 4 | 3 | 5 | 3 |
| Easy to learn and explain | 25% | 4 | 3 | 4 | 4 |
| Low cost | 20% | 5 | 3 | 4 | 3 |
| Ready for photo measuring | 15% | 4 | 5 | 3 | 5 |
| Easy to change or hire for later | 10% | 4 | 3 | 4 | 4 |
| **Total** | **100%** | **420** | **330** | **415** | **365** |

**Database**

| What matters | Weight | PostgreSQL | MongoDB |
|---|---|---|---|
| Fits linked data and rules | 35% | 5 | 3 |
| Saves related records together | 25% | 5 | 4 |
| Low cost | 20% | 4 | 4 |
| Easy to learn | 20% | 3 | 4 |
| **Total** | **100%** | **440** | **365** |

**What could change the result:** if we know Python well but not JavaScript, "easy to learn" becomes 2 for Next.js and 5 for Python. The totals become 365 and 390, so Python wins. The team's real skills matter more than what is popular.

## Costs and limits to know

| Stage | What we use | Cost |
|---|---|---|
| College demo and free seller tests | Vercel Hobby and Supabase Free | ₹0 |
| When NaapLo starts earning | Vercel Pro and Supabase Pro | From about $45 a month in total |

- Vercel's free plan is only for personal or non-commercial use, so we cannot run a paid product on it.
- Supabase's free plan gives a 500 MB database and pauses a project after 1 week without use. We must open the app before a demo. It has no automatic backups, so we must export our data ourselves.
- Supabase's built-in email sends only to our own team, 2 messages an hour. Password reset for real sellers needs a separate email service.

## Evidence

**Checked on 27 December 2026**

- [Supabase pricing](https://supabase.com/pricing): free plan limits and paid plan price.
- [Supabase email guide](https://supabase.com/docs/guides/auth/auth-smtp): limits of the built-in email.
- [Vercel terms](https://vercel.com/legal/terms) and [Vercel pricing](https://vercel.com/pricing): free plan use and paid plan price.
- [Next.js guide](https://nextjs.org/docs/app/guides/backend-for-frontend): Next.js can handle our API requests, but it says this is "not a full backend replacement". Our version 1 has short, simple requests, so we expect it to be enough.
- [Stack Overflow survey 2026](https://stackoverflow.blog/2026/10/06/the-results-of-the-2026-developer-survey-are-here/): 62% use JavaScript and 58% use Python. Help and developers should be easy to find for both.

**Experiments we plan (no results yet)**

| Experiment | It passes if |
|---|---|
| Build only the box and cost calculation in JavaScript | All 10 examples match our hand answers |
| Make one small journey: log in, save a box, see it on a phone | It works on the free plans, and we can explain every part |
| Log in as seller A and try to open seller B's box | It is refused |
| Send 20 requests at once | 95 of 100 results appear within 1 second (NFR-004) |
| Before version 2: measure 20 box-shaped items from photos, in the browser | 18 of 20 are within 1 cm on each side (NFR-001) |

**Untested assumptions**

- Sellers will accept a web app instead of an app from the Play Store.
- We can learn JavaScript and Next.js well enough in the time we have.
- Photo measuring can work inside the phone's browser.

## When we would reconsider

- **Photo test fails in the browser:** add a small Python service only for photos and keep the rest.
- **Sellers don't return because it is not an app:** first make the web app installable, then think about an Android app.
- **The small journey is too hard to build or explain:** compare again with Python.
- **NaapLo starts earning or reaches a free limit:** move to paid plans or compare other hosts.

The decision is recorded as D06 in [DECISIONS.md](DECISIONS.md).