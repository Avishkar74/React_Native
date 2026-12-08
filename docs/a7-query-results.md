# A7 query results (real, from the live Supabase project)

Run on Dec 8, 2026 in the project's SQL Editor after `schema.sql`, `seed.sql` and `permissions.sql`.

| Check | Result |
|---|---|
| Categories (id:name) | 1:Stationery, 2:Snacks, 3:Study Gear, 4:Bottles, 5:Room Essentials |
| Products per category | Bottles=3, Room Essentials=3, Snacks=3, Stationery=4, Study Gear=3 (16 total) |
| Odd-count category exists | yes (3 in four categories) |
| Priced below Rs 100 (via public API) | Sticky Notes Set 45, Gel Pen Pack 50, Ruled Notebook A5 60, Oat Cookies 70, Roasted Makhana 80, Peanut Chikki 90, Pencil Case 95 |

The other exercises in `database/queries.sql` (ILIKE search, JOIN, update of one image) were NOT individually run and captured. Run them and paste results here if your evaluator wants them.
Note: image URLs are temporary placeholders from picsum.photos.
