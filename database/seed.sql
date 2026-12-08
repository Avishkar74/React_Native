-- A7: seed data. Category ids are resolved by name, never assumed.
-- Run once. The "on conflict" makes a re-run harmless for categories.
insert into public.category (name, image) values
  ('Stationery',      'https://picsum.photos/seed/campus-stationery/300/300'),
  ('Snacks',          'https://picsum.photos/seed/campus-snacks/300/300'),
  ('Study Gear',      'https://picsum.photos/seed/campus-studygear/300/300'),
  ('Bottles',         'https://picsum.photos/seed/campus-bottles/300/300'),
  ('Room Essentials', 'https://picsum.photos/seed/campus-room/300/300')
on conflict (name) do nothing;
-- NOTE: images above are temporary placeholders.

insert into public.products (name, image, quantity, price, stock, category_id)
select v.name, v.image, v.quantity, v.price, v.stock, c.id
from (values
  ('Ruled Notebook A5',     'https://picsum.photos/seed/campus-p1/300/300',  '200 pages',            60,  40, 'Stationery'),
  ('Gel Pen Pack',          'https://picsum.photos/seed/campus-p2/300/300',  'Pack of 5',            50,  80, 'Stationery'),
  ('Sticky Notes Set',      'https://picsum.photos/seed/campus-p3/300/300',  '4 colours, 100 sheets',45,  60, 'Stationery'),
  ('Peanut Chikki',         'https://picsum.photos/seed/campus-p4/300/300',  'Pack of 6',            90,  30, 'Snacks'),
  ('Roasted Makhana',       'https://picsum.photos/seed/campus-p5/300/300',  '100 g',                80,  25, 'Snacks'),
  ('Oat Cookies',           'https://picsum.photos/seed/campus-p6/300/300',  'Box of 10',            70,  35, 'Snacks'),
  ('Scientific Calculator', 'https://picsum.photos/seed/campus-p7/300/300',  '1 piece',             650,  12, 'Study Gear'),
  ('Laptop Sleeve 14in',    'https://picsum.photos/seed/campus-p8/300/300',  '1 piece',             499,  15, 'Study Gear'),
  ('Desk Lamp LED',         'https://picsum.photos/seed/campus-p9/300/300',  '1 piece',             799,  10, 'Study Gear'),
  ('Steel Bottle',          'https://picsum.photos/seed/campus-p10/300/300', '750 ml',              350,  20, 'Bottles'),
  ('Sipper Bottle',         'https://picsum.photos/seed/campus-p11/300/300', '600 ml',              199,  28, 'Bottles'),
  ('Insulated Flask',       'https://picsum.photos/seed/campus-p12/300/300', '500 ml',              599,  14, 'Bottles'),
  ('Hostel Bedsheet',       'https://picsum.photos/seed/campus-p13/300/300', 'Single, cotton',      450,  18, 'Room Essentials'),
  ('Clip-on Fan',           'https://picsum.photos/seed/campus-p14/300/300', '1 piece',             699,   9, 'Room Essentials'),
  ('Storage Box',           'https://picsum.photos/seed/campus-p15/300/300', '25 L',                320,  22, 'Room Essentials'),
  ('Pencil Case',           'https://picsum.photos/seed/campus-p16/300/300', '1 piece',              95,  50, 'Stationery')
) as v(name, image, quantity, price, stock, category_name)
join public.category c on c.name = v.category_name;
-- Stationery now has 4 and the others 3. Run seed once only; products has no unique key by design.
