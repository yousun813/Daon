-- Task 009: 초기 스키마, 권한, RLS, Storage 버킷 (docs/db-schema.md)

-- updated_at 갱신 함수
create function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table public.site_content (
  id uuid primary key default gen_random_uuid(),
  key text not null unique,
  page text not null check (page in ('home', 'about', 'works', 'process', 'faq', 'contact', 'footer', 'privacy')),
  value text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint site_content_key_prefix check (split_part(key, '.', 1) = page)
);

create table public.category (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text not null,
  size text not null,
  material text not null,
  min_quantity text not null,
  image_url text,
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 카테고리 삭제는 소속 작품이 있으면 거부한다 (기본값, Task 017에서 재검토)
create table public.work (
  id uuid primary key default gen_random_uuid(),
  slug text not null,
  category_id uuid not null references public.category (id),
  title text not null,
  description text not null,
  images text[] not null default '{}',
  material text not null,
  size text not null,
  production_period text not null,
  audience text not null check (audience in ('b2c', 'b2b', 'both')),
  is_featured boolean not null default false,
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (category_id, slug)
);

create table public.process_step (
  id uuid primary key default gen_random_uuid(),
  sort_order integer not null,
  title text not null,
  description text not null,
  preparation text not null,
  duration text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.faq (
  id uuid primary key default gen_random_uuid(),
  sort_order integer not null,
  question text not null,
  answer text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.inquiry (
  id uuid primary key default gen_random_uuid(),
  customer_type text not null check (customer_type in ('personal', 'business')),
  name text not null,
  phone text,
  email text,
  company_name text,
  department text,
  category_id uuid references public.category (id) on delete set null,
  desired_size text,
  quantity text,
  budget text,
  purpose text check (purpose in ('promo', 'exhibition', 'goods', 'etc')),
  inquiry_type text not null check (inquiry_type in ('custom_order', 'quote', 'consult', 'etc')),
  message text not null,
  desired_date date,
  work_id uuid references public.work (id) on delete set null,
  work_title_snapshot text,
  privacy_consent_at timestamptz not null,
  ip_hash text,
  client_token uuid not null unique,
  email_status text not null default 'pending' check (email_status in ('pending', 'sent', 'failed')),
  email_error text,
  status text not null default 'new' check (status in ('new', 'in_progress', 'done')),
  admin_memo text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint inquiry_contact_required check (phone is not null or email is not null)
);

-- rate limit 조회용
create index inquiry_ip_hash_created_at_idx on public.inquiry (ip_hash, created_at);

-- 갱신 트리거
create trigger set_updated_at before update on public.site_content for each row execute function public.set_updated_at();
create trigger set_updated_at before update on public.category for each row execute function public.set_updated_at();
create trigger set_updated_at before update on public.work for each row execute function public.set_updated_at();
create trigger set_updated_at before update on public.process_step for each row execute function public.set_updated_at();
create trigger set_updated_at before update on public.faq for each row execute function public.set_updated_at();
create trigger set_updated_at before update on public.inquiry for each row execute function public.set_updated_at();

-- RLS
alter table public.site_content enable row level security;
alter table public.category enable row level security;
alter table public.work enable row level security;
alter table public.process_step enable row level security;
alter table public.faq enable row level security;
alter table public.inquiry enable row level security;

-- 권한: 프로젝트의 자동 노출 설정과 무관하게 모두 회수한 뒤 필요한 것만 부여한다
revoke all on table
  public.site_content, public.category, public.work,
  public.process_step, public.faq, public.inquiry
from anon, authenticated, service_role;

grant select on table
  public.site_content, public.category, public.work,
  public.process_step, public.faq
to anon;

grant select, insert, update, delete on table
  public.site_content, public.category, public.work,
  public.process_step, public.faq, public.inquiry
to service_role;

-- 공개 읽기 정책. inquiry는 정책도 권한도 두지 않는다 (관리자 정책은 Task 015)
create policy "공개 문구 조회" on public.site_content for select to anon using (true);
create policy "공개 제작단계 조회" on public.process_step for select to anon using (true);
create policy "공개 FAQ 조회" on public.faq for select to anon using (true);
create policy "노출 카테고리 조회" on public.category for select to anon using (is_published);
create policy "노출 작품 조회" on public.work for select to anon using (
  is_published
  and exists (
    select 1 from public.category c
    where c.id = work.category_id and c.is_published
  )
);

-- 이미지 공개 버킷. 업로드 정책은 없으므로 쓰기는 서버 키만 가능하다
insert into storage.buckets (id, name, public)
values ('images', 'images', true)
on conflict (id) do nothing;
