# Technology choices

This document compares the technologies for version 1 and says what we chose. The decisions are recorded as D07 and D08 in [DECISIONS.md](DECISIONS.md).

## What the choice must respect

- One developer, with 5 to 6 hours a day, and a first release on 3 January 2027.
- The developer knows JavaScript, Python, HTML, CSS, Node.js and SQL, and has used React with AI help.
- The developer must understand and explain all the code.
- ₹0 a month while building and testing (NFR-011).
- Small load: 100 sellers, with 20 using it at once (NFR-010).
- Development continues after the first release, so the box and cost calculation must not depend on any one tool.

## Summary

| Layer | Choice | Status |
|---|---|---|
| Screens | HTML, CSS and JavaScript, without a framework | Accepted (D07) |
| Server | Node.js with Express | Accepted (D07) |
| Database | PostgreSQL | Accepted (D07) |
| Login | Our own login, with password hashes and sessions in PostgreSQL | Proposed (D08), decide before building FR-001 |
| Hosting | Vercel for the app and Supabase for PostgreSQL, both on free plans | Proposed, test before relying on it |
| Tests and checks | Node.js test runner, ESLint and Prettier | Accepted |

## 1. Screens and server

**Requirements:** works on a phone and a laptop (NFR-008), easy for new sellers (NFR-005), rules checked on the server (NFR-006).

| | Express + plain HTML/CSS/JS | Next.js | FastAPI (Python) + plain HTML/CSS/JS |
|---|---|---|---|
| Advantages | Every step from screen to server is visible. One language. Few new ideas | Screens and server in one tool. Reusable screen parts | Strong tools for photo measuring later |
| Disadvantages | More hand-written code for interactive screens | Hides some steps. Needs React and Next.js rules | Two languages |
| Difficulty for us | Low | High in the time we have | Medium |
| Hosting and maintenance | One small app. We update Express ourselves | One app, with more frequent framework changes to follow | One small app, plus a Python setup |
| Limits | Large, complex screens become hard to manage | Harder to explain line by line | Browser code still needs JavaScript |

**Choice:** Express with plain HTML, CSS and JavaScript. It is the simplest option that we can fully explain.

**This would change if** the screens become too complex to manage by hand (then add React), or photo measuring fails in the browser (then add a small Python service only for photos).

## 2. Database

**Requirements:** sellers, boxes, products and prices are linked. A seller sees only their own data (BR-10).

| | PostgreSQL | SQLite | MongoDB |
|---|---|---|---|
| Advantages | Links and rules are checked by the database. Uses SQL, which we know | No separate server. Very easy to start | Flexible records |
| Disadvantages | Tables must be planned first | The data is one file, which many free hosts do not keep | We must check most links ourselves |
| Difficulty for us | Low to medium | Low | Medium, because it is new to us |
| Hosting and maintenance | Many companies offer it, so we can move | Needs a host with a permanent disk | Needs a separate hosted service |
| Limits | Free plans limit size | Weaker when many people save at once | Does not suit linked data as well |

**Choice:** PostgreSQL.

**This would change if** NaapLo became a tool for one seller on one computer. Then SQLite would be enough.

## 3. Login

**Requirements:** register, log in and log out (FR-001). Password reset (FR-028) comes after the first release.

| | Our own login with sessions | Supabase Auth |
|---|---|---|
| Advantages | We can explain every step. No email service is needed yet | Ready-made, and includes password reset |
| Disadvantages | We are responsible for doing it safely | Hides steps. Its built-in email sends only to our own team |
| Difficulty for us | Medium | Medium |
| Hosting and maintenance | Stored in our own database | Depends on another company |
| Limits | We must build password reset ourselves | Real sellers need a separate email service |

**Proposed:** our own login. We never save the password itself, only a salted hash made with Node.js's built-in `scrypt`. The browser gets a random session ID in a cookie that page scripts cannot read.

**This would change if** we need Google login or cannot test our own login properly.

## 4. Hosting

**Requirements:** ₹0 a month (NFR-011), and results within 1 second (NFR-004).

| | Vercel | Render |
|---|---|---|
| Advantages | Runs Express without extra setup, and deploys from GitHub | Runs Express as a normal, always-running program |
| Disadvantages | Runs the app as a function, so nothing can be kept in memory between requests | The free app sleeps after 15 minutes and takes about 1 minute to wake |
| Difficulty for us | Low | Low |
| Limits | The free plan is only for personal, non-commercial use | Its free database expires after 30 days |

For the database, Supabase's free plan gives 500 MB. It pauses after 1 week without use and has no automatic backups, so we must open the app before a demo and export our data ourselves.

**Proposed:** Vercel for the app and Supabase only as a PostgreSQL database.

**This would change if** NaapLo starts earning, because we must then pay or move, or if the app does not work well as a function.

## 5. Checks

The Node.js test runner is built in, so it adds no dependency. Jest and Vitest do more, but we don't need more yet. ESLint finds likely mistakes and Prettier keeps the layout the same.

## Not needed now

AI, a mobile app, payments and live courier prices are not needed to prove the idea, so we leave them out.

## Evidence

**Checked on 27 December 2026:** [Supabase pricing](https://supabase.com/pricing), [Supabase email limits](https://supabase.com/docs/guides/auth/auth-smtp), [Vercel terms](https://vercel.com/legal/terms).

**Checked on 29 December 2026:** [Express on Vercel](https://vercel.com/docs/frameworks/backend/express), [Render free plan](https://render.com/docs/free).

The advantages, disadvantages and difficulty ratings are our own judgement, not test results.

## Experiments we plan (no results yet)

| Experiment | It passes if |
|---|---|
| Build only the box and cost calculation | All 10 examples match our hand answers |
| Put the empty app online | The health check opens from a phone |
| Log in as seller A and try to open seller B's box | It is refused |
| Send 20 requests at once | 95 of 100 results appear within 1 second (NFR-004) |
