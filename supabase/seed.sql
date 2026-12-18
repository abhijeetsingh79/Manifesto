-- ManifestoWatch seed data (safe to run more than once). Run AFTER schema.sql

-- Chief ministers
insert into public.chief_ministers (state_slug, state_name, cm_name, party, total_seats, majority_mark) values
  ('andhra-pradesh', 'Andhra Pradesh', 'N. Chandrababu Naidu', 'TDP', 175, 88),
  ('arunachal-pradesh', 'Arunachal Pradesh', 'Pema Khandu', 'BJP', 60, 31),
  ('assam', 'Assam', 'Himanta Biswa Sarma', 'BJP', 126, 64),
  ('bihar', 'Bihar', 'Samrat Choudhary', 'BJP', 243, 122),
  ('chhattisgarh', 'Chhattisgarh', 'Vishnu Deo Sai', 'BJP', 90, 46),
  ('goa', 'Goa', 'Pramod Sawant', 'BJP', 40, 21),
  ('gujarat', 'Gujarat', 'Bhupendra Patel', 'BJP', 182, 92),
  ('haryana', 'Haryana', 'Nayab Singh Saini', 'BJP', 90, 46),
  ('himachal-pradesh', 'Himachal Pradesh', 'Sukhvinder Singh Sukhu', 'INC', 68, 35),
  ('jharkhand', 'Jharkhand', 'Hemant Soren', 'JMM', 81, 41),
  ('karnataka', 'Karnataka', 'D. K. Shivakumar', 'INC', 224, 113),
  ('kerala', 'Kerala', 'V. D. Satheesan', 'INC', 140, 71),
  ('madhya-pradesh', 'Madhya Pradesh', 'Mohan Yadav', 'BJP', 230, 116),
  ('maharashtra', 'Maharashtra', 'Devendra Fadnavis', 'BJP', 288, 145),
  ('manipur', 'Manipur', 'Yumnam Khemchand Singh', 'BJP', 60, 31),
  ('meghalaya', 'Meghalaya', 'Conrad Sangma', 'NPP', 60, 31),
  ('mizoram', 'Mizoram', 'Lalduhoma', 'ZPM', 40, 21),
  ('nagaland', 'Nagaland', 'Neiphiu Rio', 'NPF', 60, 31),
  ('odisha', 'Odisha', 'Mohan Charan Majhi', 'BJP', 147, 74),
  ('punjab', 'Punjab', 'Bhagwant Mann', 'AAP', 117, 59),
  ('rajasthan', 'Rajasthan', 'Bhajan Lal Sharma', 'BJP', 200, 101),
  ('sikkim', 'Sikkim', 'Prem Singh Tamang', 'SKM', 32, 17),
  ('tamil-nadu', 'Tamil Nadu', 'C. Joseph Vijay', 'TVK', 234, 118),
  ('telangana', 'Telangana', 'A. Revanth Reddy', 'INC', 119, 60),
  ('tripura', 'Tripura', 'Manik Saha', 'BJP', 60, 31),
  ('uttar-pradesh', 'Uttar Pradesh', 'Yogi Adityanath', 'BJP', 403, 202),
  ('uttarakhand', 'Uttarakhand', 'Pushkar Singh Dhami', 'BJP', 70, 36),
  ('west-bengal', 'West Bengal', 'Suvendu Adhikari', 'BJP', 294, 148),
  ('delhi', 'Delhi', 'Rekha Gupta', 'BJP', 70, 36),
  ('jammu-and-kashmir', 'Jammu and Kashmir', 'Omar Abdullah', 'JKNC', 90, 46),
  ('puducherry', 'Puducherry', 'N. Rangasamy', 'AINRC', 30, 16)
on conflict (state_slug) do update set state_name=excluded.state_name, cm_name=excluded.cm_name, party=excluded.party, total_seats=excluded.total_seats, majority_mark=excluded.majority_mark;

-- Original promises from promise.js
insert into public.promises (id, state_slug, level, title, party, leader, category, source_type, source_page, source_link) overriding system value values
  (1, 'punjab', 'state', 'Improve facilities and infrastructure in government hospitals', 'AAP', 'Bhagwant Mann', 'Health', 'manifesto', 14, 'https://example.com/punjab-manifesto.pdf'),
  (2, 'punjab', 'state', 'Provide quality education in government schools', 'AAP', 'Bhagwant Mann', 'Education', 'manifesto', 18, 'https://example.com/punjab-manifesto.pdf'),
  (3, 'punjab', 'state', 'Create more employment opportunities for young people', 'AAP', 'Bhagwant Mann', 'Employment', 'manifesto', 22, 'https://example.com/punjab-manifesto.pdf'),
  (4, 'punjab', 'state', 'Improve the availability of clean drinking water in villages', 'AAP', 'Bhagwant Mann', 'Infrastructure', 'manifesto', 26, 'https://example.com/punjab-manifesto.pdf'),
  (5, 'punjab', 'state', 'Strengthen public transport services across the state', 'AAP', 'Bhagwant Mann', 'Transport', 'manifesto', 30, 'https://example.com/punjab-manifesto.pdf'),
  (6, 'punjab', 'state', 'Introduce better support programmes for farmers', 'AAP', 'Bhagwant Mann', 'Agriculture', 'manifesto', 34, 'https://example.com/punjab-manifesto.pdf'),
  (7, 'punjab', 'state', 'Improve drainage systems to reduce urban flooding', 'AAP', 'Bhagwant Mann', 'Infrastructure', 'manifesto', 38, 'https://example.com/punjab-manifesto.pdf'),
  (8, 'punjab', 'state', 'Expand skill development programmes for students', 'AAP', 'Bhagwant Mann', 'Education', 'manifesto', 42, 'https://example.com/punjab-manifesto.pdf'),
  (9, 'haryana', 'state', 'Improve access to healthcare in rural areas', 'BJP', 'Nayab Singh Saini', 'Health', 'manifesto', 12, 'https://example.com/haryana-manifesto.pdf'),
  (10, 'haryana', 'state', 'Expand vocational training opportunities for youth', 'BJP', 'Nayab Singh Saini', 'Employment', 'manifesto', 20, 'https://example.com/haryana-manifesto.pdf'),
  (11, 'haryana', 'state', 'Improve irrigation facilities for agricultural land', 'BJP', 'Nayab Singh Saini', 'Agriculture', 'manifesto', 28, 'https://example.com/haryana-manifesto.pdf'),
  (12, 'himachal-pradesh', 'state', 'Strengthen healthcare facilities in remote districts', 'INC', 'Sukhvinder Singh Sukhu', 'Health', 'manifesto', 10, 'https://example.com/himachal-manifesto.pdf'),
  (13, 'himachal-pradesh', 'state', 'Improve road connectivity in mountain villages', 'INC', 'Sukhvinder Singh Sukhu', 'Infrastructure', 'manifesto', 16, 'https://example.com/himachal-manifesto.pdf'),
  (14, 'himachal-pradesh', 'state', 'Promote tourism and create local employment', 'INC', 'Sukhvinder Singh Sukhu', 'Tourism', 'manifesto', 24, 'https://example.com/himachal-manifesto.pdf'),
  (15, 'rajasthan', 'state', 'Improve drinking water supply in drought-prone regions', 'BJP', 'Bhajan Lal Sharma', 'Infrastructure', 'manifesto', 14, 'https://example.com/rajasthan-manifesto.pdf'),
  (16, 'rajasthan', 'state', 'Increase access to healthcare in rural communities', 'BJP', 'Bhajan Lal Sharma', 'Health', 'manifesto', 21, 'https://example.com/rajasthan-manifesto.pdf'),
  (17, 'rajasthan', 'state', 'Develop new skill training programmes for young people', 'BJP', 'Bhajan Lal Sharma', 'Employment', 'manifesto', 29, 'https://example.com/rajasthan-manifesto.pdf'),
  (18, 'uttar-pradesh', 'state', 'Improve safety and facilities for women in public spaces', 'BJP', 'Yogi Adityanath', 'Public Safety', 'manifesto', 11, 'https://example.com/up-manifesto.pdf'),
  (19, 'uttar-pradesh', 'state', 'Upgrade government school infrastructure', 'BJP', 'Yogi Adityanath', 'Education', 'manifesto', 19, 'https://example.com/up-manifesto.pdf'),
  (20, 'uttar-pradesh', 'state', 'Improve public transport connectivity in smaller towns', 'BJP', 'Yogi Adityanath', 'Transport', 'manifesto', 27, 'https://example.com/up-manifesto.pdf'),
  (21, 'maharashtra', 'state', 'Expand affordable healthcare services in rural districts', 'BJP', 'Devendra Fadnavis', 'Health', 'manifesto', 13, 'https://example.com/maharashtra-manifesto.pdf'),
  (22, 'maharashtra', 'state', 'Support farmers with improved irrigation facilities', 'BJP', 'Devendra Fadnavis', 'Agriculture', 'manifesto', 23, 'https://example.com/maharashtra-manifesto.pdf'),
  (23, 'maharashtra', 'state', 'Develop better public transport in growing urban areas', 'BJP', 'Devendra Fadnavis', 'Transport', 'manifesto', 31, 'https://example.com/maharashtra-manifesto.pdf'),
  (24, 'delhi', 'state', 'Improve cleanliness and waste management across Delhi', 'BJP', 'Rekha Gupta', 'Environment', 'manifesto', 12, 'https://example.com/delhi-manifesto.pdf'),
  (25, 'delhi', 'state', 'Improve access to clean drinking water in residential areas', 'BJP', 'Rekha Gupta', 'Infrastructure', 'manifesto', 20, 'https://example.com/delhi-manifesto.pdf'),
  (26, 'delhi', 'state', 'Strengthen public healthcare facilities in local communities', 'BJP', 'Rekha Gupta', 'Health', 'manifesto', 28, 'https://example.com/delhi-manifesto.pdf')
on conflict (state_slug, title) do nothing;

select setval(pg_get_serial_sequence('public.promises','id'), (select max(id) from public.promises));

-- Fill each state up to 20 promises with sample promises
drop table if exists pg_temp.promise_templates;
create temp table promise_templates (category text, title text);
insert into promise_templates values
  ('Health', 'Open more primary health centres in rural areas'),
  ('Education', 'Fill vacant teacher posts in government schools'),
  ('Employment', 'Run regular recruitment drives for government jobs'),
  ('Agriculture', 'Ensure fair and timely payment for crop procurement'),
  ('Women Safety', 'Set up women help desks and safety measures in every district'),
  ('Women Empowerment', 'Support women self-help groups with easy credit'),
  ('Infrastructure', 'Build and repair roads connecting every village'),
  ('Water', 'Provide tap water connection to every household'),
  ('Electricity', 'Ensure reliable power supply for homes and farms'),
  ('Housing', 'Provide affordable housing for low-income families'),
  ('Transport', 'Introduce more electric buses in major cities'),
  ('Environment', 'Reduce air and water pollution through strict enforcement'),
  ('Digital Governance', 'Provide major government services online within a fixed time'),
  ('Anti-Corruption', 'Create a transparent complaint system against corruption'),
  ('Law and Order', 'Modernise police stations and cut case response time'),
  ('Industry', 'Attract new industries and simplify business approvals'),
  ('Startups', 'Support youth startups with seed funding and mentoring'),
  ('Tourism', 'Develop and promote tourism in {state}'),
  ('Sports', 'Build sports facilities and academies at district level'),
  ('Youth Skills', 'Expand skill training centres linked to local jobs'),
  ('Senior Citizens', 'Increase pension and welfare support for senior citizens'),
  ('Food Security', 'Strengthen ration delivery and food security'),
  ('Health Insurance', 'Extend health insurance cover to more families'),
  ('Higher Education', 'Open new colleges and improve university standards'),
  ('Urban Development', 'Improve drainage and sanitation in towns and cities'),
  ('Disaster Management', 'Strengthen flood and disaster preparedness'),
  ('Culture', 'Protect and promote local language, art and heritage'),
  ('Finance', 'Reduce state debt and publish yearly budget progress reports');

insert into public.promises (state_slug, level, title, party, leader, category, source_type)
select cm.state_slug, 'state', replace(t.title, '{state}', cm.state_name), cm.party, cm.cm_name, t.category, 'sample'
from public.chief_ministers cm
cross join lateral (
  select pt.*
  from promise_templates pt
  where not exists (
    select 1 from public.promises p where p.state_slug = cm.state_slug and p.category = pt.category
  )
  order by md5(cm.state_slug || pt.category)
  limit greatest(20 - (select count(*) from public.promises p where p.state_slug = cm.state_slug), 0)
) t
on conflict (state_slug, title) do nothing;

-- Feed
insert into public.feed (id, title, date, image, text) values
  (1, '''Lawyers Can Escape Pollution By Working From Home, Not Judges'': Supreme Court', '2026-10-28', 'https://c.ndtvimg.com/2026-10/mgo2urv4_supreme-court-news_625x300_05_October_26.jpg?im=FeatureCrop,algorithm=dnn,width=773,height=435', 'The Supreme Court has been monitoring issues linked to air pollution and the use of firecrackers in Delhi and surrounding areas for the past several years.'),
  (2, '"Guess How Many Congress Won?" PM''s Taunt With Emoji After MLC Results', '2026-10-28', 'https://c.ndtvimg.com/2026-10/co4hln3o_modi-ji_625x300_28_October_26.jpg?im=FeatureCrop,algorithm=dnn,width=1280,height=720&downsize=723:486', 'The Congress failed to open its account in the by-elections held for 28 Legislative Council seats across four states.'),
  (3, 'Cabinet Approves Rs 10,000 Crore Scheme To Boost Container Manufacturing', '2026-10-28', 'https://c.ndtvimg.com/2026-10/fb1eatjk_container-manufacturing-promotion-scheme_625x300_28_October_26.jpeg?downsize=773:435', 'The scheme aims to generate an estimated 3,000 direct jobs and over 50,000 indirect jobs.'),
  (4, 'BJP Picks Hardeep Puri For Rajya Sabha ByPoll From Madhya Pradesh', '2026-10-28', 'https://c.ndtvimg.com/2026-08/eju31l64_hardeep-singh-puri_625x300_07_August_26.jpg?downsize=773:435', 'Hardeep Puri, the only Sikh minister in the Narendra Modi cabinet, was earlier elected unopposed to Rajya Sabha from Uttar Pradesh.'),
  (5, 'Adani Ports Revenue Crosses Rs 11,300 Crore In Q2, Raises FY27 Outlook', '2026-10-28', 'https://c.ndtvimg.com/2026-10/hv25po38_adani-ports-_625x300_28_October_26.jpeg?downsize=773:435', 'The logistics business reported 21 per cent growth in revenue, aided by the expansion of its integrated "shore-to-door" network.'),
  (6, 'Tamil Nadu Revises Auto Fares After 13 Years, Minimum Fare Doubled To Rs 50', '2026-10-28', 'https://c.ndtvimg.com/2026-10/2el7kfjo_tamil-nadu-auto-generic-_625x300_28_October_26.jpeg?downsize=723:486', 'The government fixed the Ghat fare at 1.2 times the minimum fare, with a base fare of Rs 60, and also fixed the additional Ghat fare at Rs 30 per kilometre.')
on conflict (id) do update set title=excluded.title, date=excluded.date, image=excluded.image, text=excluded.text;
