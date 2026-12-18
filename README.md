# ManifestoWatch

Explore what state governments promised, vote on whether they kept those promises, and compare Chief Ministers.
React + Vite + Supabase (login, database, realtime).

## Features
- **All data in Supabase**: 31 states/UTs with a Chief Minister, 20 promises each (620 total), news feed
- **Signup / Login** (Supabase Auth, works on any device)
- **Like / Dislike**: one vote per user per promise (click again to remove, click the other to switch).
  The screen updates instantly, saving happens in the background.
- **Status decided by public votes**: more likes = Fulfilled, more dislikes = Broken, equal = Pending
- **States page**: every state in one place with search and a progress bar
- **State page**: filter by Fulfilled / Broken / Pending, search, sort by most liked / disliked
- **Compare**: pick any two Chief Ministers, see who fulfilled more (overall and category by category)
- **Tracker**: leaderboard of states and the most appreciated promises
- **Promise page** with live public comments, **My Votes** page, **About** page (how it works + democracy facts)

## Setup (10 minutes)

### 1. Database
1. https://supabase.com -> your project -> **SQL Editor** -> New query.
2. Paste all of `supabase/schema.sql` -> **Run**.
3. New query -> paste all of `supabase/seed.sql` -> **Run**. (Both files are safe to run again.)
4. Authentication -> Sign In / Providers -> Email -> turn OFF "Confirm email" for easy testing.

### 2. Connect
Copy `.env.example` to `.env` and paste your Project URL and anon key (Project Settings -> API).

### 3. Run
```
npm install
npm run dev
```

### 4. Deploy (use on any device)
Push to GitHub -> https://vercel.com -> import the repo -> add `VITE_SUPABASE_URL` and
`VITE_SUPABASE_ANON_KEY` -> Deploy.

## IMPORTANT: sample promises
Your original 26 promises are kept as they were (ids 1-26, so old votes stay linked).
The other 594 promises are **sample** promises (generic topics such as health, education, jobs),
marked `source_type = 'sample'` and shown as "Sample promise - source not verified yet".
They are NOT real manifesto quotes. To use real data, add rows to the `promises` table
(Table Editor -> promises -> Insert row, or import a CSV) and delete the sample ones:
```sql
delete from promises where source_type = 'sample';
```

## Changing the data
- Edit `supabase/source-data/*.js`, then run `node supabase/source-data/build_seed.mjs` to rebuild `seed.sql`.
- Or edit directly in the Supabase Table Editor, no code change needed.

## How "one vote only" works
`votes` has `unique (user_id, promise_id)`, so the database itself refuses a second vote, and Row Level
Security lets users touch only their own votes. Public totals live in `promise_counts`, kept correct by a
database trigger, so nobody can fake them from the browser.

## Not included
Chandigarh, Ladakh, Andaman & Nicobar and Lakshadweep have no elected Chief Minister, so they are not in the list.
