# A8: Data API security

STATUS: SQL written; Postman evidence not yet captured (needs the live project).

## Three layers
1. **Table exposure**: the table is in the `public` schema that the Data API exposes.
2. **Operation privileges (GRANT)**: `anon` and `authenticated` get `SELECT` only. No INSERT, UPDATE or DELETE.
3. **Row policies (RLS)**: SELECT policies allow all categories and only `is_available = true` products.

## Why the keys matter
The publishable (anon) key is meant to be public: it only identifies the project, and the database enforces what that role may do. The database password and secret/service-role key bypass these rules, so they must never be in the app or the repo.

## Postman checks (to run; replace the placeholders)
Headers on all requests: `apikey: <PUBLISHABLE_KEY>`
- `GET <PROJECT_URL>/rest/v1/category?select=*`
- `GET <PROJECT_URL>/rest/v1/products?select=*`
- `GET <PROJECT_URL>/rest/v1/products?category_id=eq.<ID>&select=*`
- `GET <PROJECT_URL>/rest/v1/products?price=lt.100&order=price.asc`
- Write test: `PATCH <PROJECT_URL>/rest/v1/products?id=eq.<ID>` body `{"price": 1}`. Expect a permission error (401/403), then GET the row and confirm the price is unchanged.
- Availability test: set `is_available = false` on one product in the SQL Editor, confirm it disappears from the public GET, then set it back to true.
Save redacted request/response screenshots into `docs/`.
