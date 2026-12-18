// Builds ../seed.sql from the data files in this folder.
// Run: node supabase/source-data/build_seed.mjs
import { writeFileSync } from 'node:fs'
import chiefMinisters from './CheifMinisters.js'
import promises from './promise.js'
import feedData from './feedData.js'

const q = (v) => (v === null || v === undefined ? 'null' : `'${String(v).replace(/'/g, "''")}'`)
const slugify = (name) =>
  name.toLowerCase().replace(/\s*&\s*/g, '-and-').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

// One generic promise per category. {state} is replaced by the state name.
// These are SAMPLE promises (source_type = 'sample') - replace with real manifesto data when you have it.
const templates = [
  ['Health', 'Open more primary health centres in rural areas'],
  ['Education', 'Fill vacant teacher posts in government schools'],
  ['Employment', 'Run regular recruitment drives for government jobs'],
  ['Agriculture', 'Ensure fair and timely payment for crop procurement'],
  ['Women Safety', 'Set up women help desks and safety measures in every district'],
  ['Women Empowerment', 'Support women self-help groups with easy credit'],
  ['Infrastructure', 'Build and repair roads connecting every village'],
  ['Water', 'Provide tap water connection to every household'],
  ['Electricity', 'Ensure reliable power supply for homes and farms'],
  ['Housing', 'Provide affordable housing for low-income families'],
  ['Transport', 'Introduce more electric buses in major cities'],
  ['Environment', 'Reduce air and water pollution through strict enforcement'],
  ['Digital Governance', 'Provide major government services online within a fixed time'],
  ['Anti-Corruption', 'Create a transparent complaint system against corruption'],
  ['Law and Order', 'Modernise police stations and cut case response time'],
  ['Industry', 'Attract new industries and simplify business approvals'],
  ['Startups', 'Support youth startups with seed funding and mentoring'],
  ['Tourism', 'Develop and promote tourism in {state}'],
  ['Sports', 'Build sports facilities and academies at district level'],
  ['Youth Skills', 'Expand skill training centres linked to local jobs'],
  ['Senior Citizens', 'Increase pension and welfare support for senior citizens'],
  ['Food Security', 'Strengthen ration delivery and food security'],
  ['Health Insurance', 'Extend health insurance cover to more families'],
  ['Higher Education', 'Open new colleges and improve university standards'],
  ['Urban Development', 'Improve drainage and sanitation in towns and cities'],
  ['Disaster Management', 'Strengthen flood and disaster preparedness'],
  ['Culture', 'Protect and promote local language, art and heritage'],
  ['Finance', 'Reduce state debt and publish yearly budget progress reports'],
]

let sql = '-- ManifestoWatch seed data (safe to run more than once). Run AFTER schema.sql\n\n'

// 1. Chief ministers
sql += '-- Chief ministers\ninsert into public.chief_ministers (state_slug, state_name, cm_name, party, total_seats, majority_mark) values\n'
sql += chiefMinisters
  .map((c) => `  (${q(slugify(c.state))}, ${q(c.state)}, ${q(c.name)}, ${q(c.party)}, ${c.totalSeats}, ${c.majorityMark})`)
  .join(',\n')
sql += '\non conflict (state_slug) do update set state_name=excluded.state_name, cm_name=excluded.cm_name, party=excluded.party, total_seats=excluded.total_seats, majority_mark=excluded.majority_mark;\n\n'

// 2. Your original promises (keep their ids so existing votes stay linked)
sql += '-- Original promises from promise.js\ninsert into public.promises (id, state_slug, level, title, party, leader, category, source_type, source_page, source_link) overriding system value values\n'
sql += promises
  .map((p) => `  (${p.id}, ${q(p.state)}, ${q(p.level)}, ${q(p.title)}, ${q(p.party)}, ${q(p.leader)}, ${q(p.category)}, ${q(p.source.type)}, ${p.source.page}, ${q(p.source.link)})`)
  .join(',\n')
sql += '\non conflict (state_slug, title) do nothing;\n\n'
sql += `select setval(pg_get_serial_sequence('public.promises','id'), (select max(id) from public.promises));\n\n`

// 3. Fill every state up to 20 promises using the templates (skips categories the state already has)
sql += '-- Fill each state up to 20 promises with sample promises\n'
sql += 'drop table if exists pg_temp.promise_templates;\ncreate temp table promise_templates (category text, title text);\n'
sql += 'insert into promise_templates values\n'
sql += templates.map(([c, t]) => `  (${q(c)}, ${q(t)})`).join(',\n') + ';\n\n'
sql += `insert into public.promises (state_slug, level, title, party, leader, category, source_type)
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
on conflict (state_slug, title) do nothing;\n\n`

// 4. Feed
sql += '-- Feed\ninsert into public.feed (id, title, date, image, text) values\n'
sql += feedData.map((f) => `  (${f.id}, ${q(f.title)}, ${q(f.date)}, ${q(f.image)}, ${q(f.text)})`).join(',\n')
sql += '\non conflict (id) do update set title=excluded.title, date=excluded.date, image=excluded.image, text=excluded.text;\n'

writeFileSync(new URL('../seed.sql', import.meta.url), sql)
console.log('seed.sql written')
