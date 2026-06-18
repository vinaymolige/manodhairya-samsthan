insert into public.testimonials (name, role, quote, published) values
  ('Anitha', 'Volunteer Teacher', 'The accessibility-first approach here makes it a joy to contribute and teach effectively.', true),
  ('Ramesh', 'Monthly Donor', 'I can clearly see how my support improves the daily life and future of each student.', true),
  ('Sujatha', 'Parent', 'The accommodation, guidance, and healthcare support brought peace to our family.', true)
on conflict do nothing;

insert into public.campaigns (slug, title, description, target_amount, raised_amount, featured, active) values
  ('sponsor-a-student', 'Sponsor a Student', 'Education, hostel accommodation, healthcare, and meals.', 1200000, 840000, true, true),
  ('health-support-fund', 'Health Support Fund', 'Medical camps and emergency support.', 500000, 320000, true, true),
  ('braille-and-tech', 'Braille Books & Assistive Tech', 'Braille material and adaptive technologies.', 350000, 210000, false, true)
on conflict (slug) do nothing;

