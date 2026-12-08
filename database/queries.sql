-- A7: query exercises.
-- 1. All categories and all products
select * from public.category order by id;
select * from public.products order by id;

-- 2. Products of one selected category (by name, not by assumed id)
select p.* from public.products p join public.category c on c.id = p.category_id where c.name = 'Snacks';

-- 3. Case-insensitive partial name search
select * from public.products where name ilike '%bottle%';

-- 4. Priced below 100, and all products by ascending price
select * from public.products where price < 100 order by price asc;
select * from public.products order by price asc;

-- 5. Join products to category names
select p.id, p.name, p.price, c.name as category from public.products p join public.category c on c.id = p.category_id order by c.name, p.name;

-- 6. Count per category, including categories with no products
select c.name, count(p.id) as product_count from public.category c left join public.products p on p.category_id = c.id group by c.name order by c.name;

-- 7. Targeted image update (one row only), then verify
update public.products set image = 'https://picsum.photos/seed/campus-p10-v2/300/300' where name = 'Steel Bottle';
select id, name, image from public.products where name = 'Steel Bottle';
