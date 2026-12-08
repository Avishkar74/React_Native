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

## Navigation flow (A3-A5)
```
Root Stack
 ├─ (tabs)  Home | Explore
 │    Home: search + category grid ──tap──▶ category/[id]
 └─ category/[id]  (FlatList of products, or "Category not found")
```

## Folder tree
```
src/
  app/
    _layout.tsx            root Stack
    (tabs)/_layout.tsx     tab navigator
    (tabs)/index.tsx       Home
    (tabs)/explore.tsx     Explore
    category/[id].tsx      dynamic category screen
  components/
    CategoryCard.tsx
    ProductCard.tsx
  data/
    categories.ts
    products.ts
```

## TypeScript models
```ts
type Category = { id: string; name: string; image: string };
type Product  = { id: string; categoryId: string; name: string; price: number; quantity: string; image: string };
```

## Test scenarios (to run on a device)
| Scenario | Expected |
|---|---|
| Type in search box | "Searching for: ..." preview, Clear button shows only when text exists |
| Tap each of 5 categories | Correct title and only its 3 products |
| Open `/category/999` | "Category not found" (error-style view) |
| Temporarily set the product filter to `[]` | "No products ... yet" empty message (different from not-found) |
| Tap ADD | Alert with that product's name, "Cart is coming soon." |
| Back / tabs | Back returns to Home, tabs work |

## Explain-it notes (for the viva)
- **Controlled input:** the TextInput's `value` comes from `useState`, and `onChangeText` updates it, so React owns the text.
- **Typed callback:** `onAdd: (product: Product) => void` means the card tells its parent which product was pressed.
- **[id] route:** one file serves every category. `useLocalSearchParams` reads the id, `find` gets the category.
- **find vs filter:** one category by id (`find`), many products by categoryId (`filter`).
- **FlatList props:** `data` is the array, `renderItem` draws one item, `keyExtractor` gives a stable key, `numColumns={2}` makes the grid.
- **Why ADD is only an alert:** carts and state management are not in this course scope yet.

## Week 3: live catalogue with Supabase (A6-A10)
Database scripts live in `database/`. Run them in your OWN Supabase dev project, in this order: `schema.sql`, `seed.sql`, `permissions.sql` (`queries.sql` is the SQL exercise file).

### Schema and relationship (A6)
One category has many products. `products.category_id` references `category.id` with `ON DELETE RESTRICT`, so a category that still has products cannot be deleted. Price is `numeric` with a `>= 0` check. Quantity is text because it is a label like "Pack of 5". RLS is on for both tables and there are no write policies.

### A9: live categories on Home
Home fetches `category` rows from Supabase once per mount (`select('id, name, image')`), shows loading, error and empty states, and ignores the response if the screen unmounted (`active` flag). Database ids are converted to strings. The category screen still uses the local A5 product data on purpose (documented limitation); local product `categoryId` values "1"-"5" match the ids the seed creates when run on a fresh project. The client is in `utils/supabase.ts` and reads `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_KEY` (publishable key only). If they are missing, Home shows a readable message instead of crashing. Copy `.env.example` to `.env`; `.env` is git-ignored.
