# A8: Data API security

## Three layers
1. **Table exposure**: tables are in the `public` schema that the Data API exposes.
2. **Operation privileges (GRANT)**: `anon` and `authenticated` have `SELECT` only.
3. **Row policies (RLS)**: SELECT policies allow all categories and only `is_available = true` products.

Why the keys matter: the publishable key only identifies the project; the database decides what the role may do. The database password and the secret key bypass these rules and are never in the app or repo.

## Real verification (Dec 8, 2026, project ref `wbjqdaxhqmwcjllvmjkp`)
Database state, queried in the SQL Editor:
- Grants: anon category SELECT; anon products SELECT; authenticated category SELECT; authenticated products SELECT (nothing else).
- Policies: category "Public can read categories" (SELECT); products "Public can read available products" (SELECT).
- RLS enabled: category = true, products = true.

HTTP checks run with `curl` and only the publishable key (equivalent to the Postman requests; no Postman screenshots were taken). Headers: `apikey: <PUBLISHABLE_KEY>`.

| Request | Result |
|---|---|
| `GET /rest/v1/category?select=id,name&order=id` | 200, 5 rows |
| `GET /rest/v1/products?select=id` | 200, 16 rows |
| `GET /rest/v1/products?category_id=eq.4` | 200, Steel Bottle, Sipper Bottle, Insulated Flask |
| `GET /rest/v1/products?price=lt.100&order=price.asc` | 200, 7 rows, ascending |
| `PATCH /rest/v1/products?id=eq.10` body `{"price":1}` | **401**, code 42501 "permission denied for table products" |
| `POST /rest/v1/category` | **401**, code 42501 "permission denied for table category" |
| `GET /rest/v1/products?id=eq.10&select=name,price` after the PATCH | Steel Bottle, 350.00 (unchanged) |

NOT done: the `is_available = false` hide-and-restore test. Do it in the SQL Editor if your evaluator asks for it.
