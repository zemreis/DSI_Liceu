import {writeFileSync} from 'node:fs';
import {questionBank} from '../server/content.js';
const lit=v=>"'"+String(v).replaceAll("'","''")+"'";
const rows=questionBank.map(q=>'('+[lit(q.id),q.islandId,lit(q.text),lit(JSON.stringify(q.options))+'::jsonb',q.correct,lit(q.explanation),lit(q.difficulty)].join(', ')+')');
writeFileSync(new URL('../supabase-questions.sql',import.meta.url),`-- Execute uma vez no SQL Editor. Não altera sessões/credenciais existentes.
begin;
create table if not exists public.cyber_questions (
 id text primary key,
 island_id smallint not null check (island_id between 1 and 12),
 question text not null,
 options jsonb not null check (jsonb_typeof(options)='array' and jsonb_array_length(options)>=2),
 correct smallint not null check (correct>=0 and correct < jsonb_array_length(options)),
 explanation text not null,
 difficulty text not null check (difficulty in ('base','intermédia','avançada')),
 active boolean not null default true
);
create index if not exists cyber_questions_island_idx on public.cyber_questions(island_id, active);
alter table public.cyber_questions enable row level security;
revoke all on public.cyber_questions from anon, authenticated;
grant select on public.cyber_questions to service_role;
insert into public.cyber_questions(id,island_id,question,options,correct,explanation,difficulty)
values
`+rows.join(',\n')+`\non conflict (id) do nothing;
commit;
`);
