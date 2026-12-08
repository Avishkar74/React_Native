# CampusStore (campusstore-mobile)

A campus-essentials browsing app built with Expo, React Native, TypeScript and Expo Router. It is a browsing UI only: no checkout, no cart. Built in milestones, tagged `assignment-1` to `assignment-10`.

## Status of verification (honest notes)
- TypeScript check (`npm run typecheck`) passes at each milestone.
- The app was **not** run on a phone or emulator by the author of this repo's commits, so there are no screenshots or demo video yet. Add your own after running `npx expo start`.

## Run
```bash
npm install
npx expo start
```

## Models
```ts
type Category = { id: string; name: string; image: string };
type Product = { id: string; category_id: string; name: string; image: string; quantity: string; price: number };
```

## Navigation flow (A3-A5)
```
Root Stack
 ├─ (tabs)  Home | Explore
 │    Home: search + category grid ──tap──▶ category/[id]
 └─ category/[id]  (FlatList of products, or "Category not found")
```

## Folder tree
```
database/  schema.sql, seed.sql, queries.sql, permissions.sql
docs/      a7-query-results.md, a8-api-security.md
utils/supabase.ts
src/
  app/  _layout.tsx, (tabs)/{_layout,index,explore}.tsx, category/[id].tsx
  components/  CategoryCard.tsx, ProductCard.tsx
  types/  category.ts, product.ts
.env.example
```
## Week 3: live catalogue with Supabase (A6-A10)
Database scripts live in `database/`. Run them in your OWN Supabase dev project, in this order: `schema.sql`, `seed.sql`, `permissions.sql` (`queries.sql` is the SQL exercise file).

### Schema and relationship (A6)
One category has many products. `products.category_id` references `category.id` with `ON DELETE RESTRICT`, so a category that still has products cannot be deleted. Price is `numeric` with a `>= 0` check. Quantity is text because it is a label like "Pack of 5". RLS is on for both tables and there are no write policies.

### A9: live categories on Home
Home fetches `category` rows from Supabase once per mount (`select('id, name, image')`), shows loading, error and empty states, and ignores the response if the screen unmounted (`active` flag). Database ids are converted to strings. The category screen still uses the local A5 product data on purpose (documented limitation); local product `categoryId` values "1"-"5" match the ids the seed creates when run on a fresh project. The client is in `utils/supabase.ts` and reads `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_KEY` (publishable key only). If they are missing, Home shows a readable message instead of crashing. Copy `.env.example` to `.env`; `.env` is git-ignored.

### A10: live products (final)
`category/[id].tsx` reads the route id and runs two independent queries with `Promise.all`: the category with `.maybeSingle()` (so a missing row is `null`, not an error) and the products with `.eq('category_id', id)` (filtered by the server). The effect depends on `[id]`, resets stale state when the id changes, and ignores late responses. The screen has four distinct states: loading, request error, category not found, and a valid empty category. Ids become strings and `price` becomes a number. The local data files were removed. An odd product count gets a layout-only spacer cell so the last card keeps equal width (the header count excludes it).

### Security model
The app only holds the project URL and the publishable key. Public read access comes from `permissions.sql` (SELECT-only grants and RLS read policies). Writes are denied for the public roles. The database password and secret key are never used in the app.

## Verification status (read this)
| Item | Status |
|---|---|
| `npm run typecheck` | passes (run in the sandbox) |
| Supabase project created, schema + seed + grants + policies applied | DONE on Dec 8, 2026 (see docs/) |
| Public read and denied-write checks over HTTP with the publishable key | DONE, results in docs/a8-api-security.md |
| Postman screenshots | NOT taken (curl was used) |
| `is_available` hide/restore test, remaining `queries.sql` exercises | NOT captured |
| App run on device/emulator, UI screenshots, demo video | NOT done. Create `.env` from `.env.example` and run `npx expo start` yourself |

### Supabase setup for your own copy
Project URL: `https://wbjqdaxhqmwcjllvmjkp.supabase.co`. Publishable key: Supabase dashboard, Project Settings, API Keys (starts with `sb_publishable_`). Put both in `.env`.

## Explain-it notes for A6-A10
- **Grant vs RLS policy:** a grant says which operations a role may attempt; an RLS policy says which rows that role may see or change. Both must allow it.
- **Why a publishable key is safe in the app:** it is only an identifier, and the database enforces what that role can do.
- **Why a SQL Editor query proves nothing about the public API:** the editor runs as a privileged role.
- **useEffect dependency `[id]`:** the effect re-runs whenever the route id changes.
- **eq + maybeSingle vs filter + find:** the database does the filtering, and an empty result is `null` instead of an exception.
- **Why Promise.all:** category and products do not depend on each other, so they load at the same time.
- **Why the spacer cell is UI only:** it fixes the layout and must never become a database row.
