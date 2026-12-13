-- Seed the four requested AHSecomX leadership profiles in their exact display order.
-- Portrait URLs are intentionally left empty until the original photographs are uploaded.
insert into public.team_members (name, designation, bio, image_url, display_order, is_published)
select v.name, v.designation,
       'Leadership team member at AHSecomX. Biography and professional background will be updated with verified information.',
       null, v.display_order, true
from (values
  ('Ali Raza','CEO & Founder',1),
  ('Saddaqat Abbas','Managing Director',2),
  ('Ali Hassan','Operations Manager',3),
  ('Malik Atif','Technical Lead',4)
) as v(name,designation,display_order)
where not exists (select 1 from public.team_members t where lower(t.name)=lower(v.name));
