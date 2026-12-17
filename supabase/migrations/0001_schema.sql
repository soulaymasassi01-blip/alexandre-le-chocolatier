-- Alexandre Le Chocolatier : schéma, contraintes, index, règles d'accès.
create table roles (id text primary key, label text not null);
insert into roles values ('admin','Administrateur'),('editor','Éditeur');
create table profiles (id uuid primary key references auth.users on delete cascade, full_name text not null default '', role_id text not null default 'editor' references roles, created_at timestamptz not null default now());

create table media (id text primary key, src text not null, alt text not null default '', kind text not null default '', source_url text not null default '', published_at date, rights text not null default 'a_obtenir' check (rights in ('a_obtenir','autorise','refuse')), position double precision not null default 0, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table categories (id text primary key, slug text not null unique, name text not null check (name<>''), description text not null default '', image text not null default '', parent_id text references categories on delete set null check (parent_id<>id), position double precision not null default 0, visible boolean not null default true, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table collections (id text primary key, slug text not null unique, name text not null check (name<>''), kind text not null check (kind in ('permanente','saisonniere','collaboration','edition_limitee')), intro text not null default '', body text not null default '', image text not null default '', gallery text[] not null default '{}', season text not null default '', starts_at date, ends_at date, visible boolean not null default false, position double precision not null default 0, source_url text not null default '', created_at timestamptz not null default now(), updated_at timestamptz not null default now(), check (ends_at is null or starts_at is null or ends_at>=starts_at));
create table products (id text primary key, slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'), name text not null check (name<>''), description text not null default '', occasions text[] not null default '{}',
  price_millimes integer check (price_millimes>=0), price_status text not null default 'fictif' check (price_status in ('confirme','releve','fictif')), unit text not null default '', weight text not null default '', format text not null default '', pieces integer check (pieces>0), flavor text not null default '',
  availability text not null default 'boutique' check (availability in ('boutique','commande','saison','passee')), customizable boolean not null default false, verification text not null default 'a_verifier' check (verification in ('confirmee','a_verifier','non_disponible')), publication text not null default 'brouillon' check (publication in ('publie','brouillon','archive')),
  featured boolean not null default false, position double precision not null default 0, source_url text not null default '', source_date date, internal_note text not null default '', created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create index products_pub on products (publication, position); create index products_price on products (price_millimes);
create table product_variants (id bigint generated always as identity primary key, product_id text not null references products on delete cascade, name text not null, price_millimes integer check (price_millimes>=0), position integer not null default 0);
create index on product_variants (product_id);
create table product_images (product_id text references products on delete cascade, media_id text references media on delete restrict, position integer not null default 0, primary key (product_id, media_id)); create index on product_images (media_id);
create table product_categories (product_id text references products on delete cascade, category_id text references categories on delete restrict, primary key (product_id, category_id)); create index on product_categories (category_id);
create table product_collections (product_id text references products on delete cascade, collection_id text references collections on delete cascade, primary key (product_id, collection_id)); create index on product_collections (collection_id);

create table flavors (id text primary key, name text not null, chocolate text not null check (chocolate in ('noir','lait','blanc')), image text not null default '', color text not null default '#f3cfae', note text not null default '', available boolean not null default true, position double precision not null default 0, updated_at timestamptz not null default now());
create table gift_boxes (id text primary key, name text not null, tagline text not null default '', capacity integer not null check (capacity between 1 and 60), cols integer not null check (cols between 1 and 8), image text not null default '', price_millimes integer check (price_millimes>=0), price_status text not null default 'fictif' check (price_status in ('confirme','releve','fictif')), available boolean not null default false, min_quantity integer not null default 1 check (min_quantity>0), position double precision not null default 0, updated_at timestamptz not null default now());
create table customization_options (id text primary key, kind text not null check (kind in ('ruban','extra')), name text not null, color text not null default '', supplement_millimes integer not null default 0 check (supplement_millimes>=0), available boolean not null default true, position double precision not null default 0, updated_at timestamptz not null default now());
create table instagram_posts (id text primary key, url text not null unique, caption text not null default '', date date, image text not null default '', product_id text references products on delete set null, collection_id text references collections on delete set null, on_home boolean not null default false, validated boolean not null default false, position double precision not null default 0);
create table homepage_sections (id text primary key, label text not null, title text not null default '', text text not null default '', image text not null default '', cta_label text not null default '', cta_href text not null default '', visible boolean not null default true, position double precision not null default 0);
create table site_settings (id text primary key check (id='site'), brand text not null, baseline text not null default '', address text not null default '', address_verified boolean not null default false, phones text[] not null default '{}', whatsapp text not null default '', email text not null default '', instagram text not null default '', facebook text not null default '', tiktok text not null default '', linkedin text not null default '', hours text not null default '', seo_title text not null default '', seo_description text not null default '', legal text not null default '', privacy text not null default '', logo text not null default 'logo.png', favicon text not null default 'cabosse.png', enable_configurator boolean not null default false, enable_events boolean not null default false, enable_b2b boolean not null default false, show_prices boolean not null default false);

-- Demandes : données personnelles, jamais lisibles par les visiteurs.
create table requests (id uuid primary key default gen_random_uuid(), kind text not null check (kind in ('contact','devis','entreprise','evenement','coffret')), status text not null default 'nouveau' check (status in ('nouveau','en_cours','contacte','devis_envoye','accepte','traite','archive')), name text not null, company text not null default '', email text not null, phone text not null default '', subject text not null default '', message text not null default '', details jsonb not null default '{}', notes text not null default '', fictitious boolean not null default false, created_at timestamptz not null default now());
create index requests_list on requests (status, created_at desc);
create table request_limits (fingerprint text not null, at timestamptz not null default now()); create index on request_limits (fingerprint, at);
create table audit_logs (id bigint generated always as identity primary key, at timestamptz not null default now(), who text not null, action text not null); create index on audit_logs (at desc);

create function touch() returns trigger language plpgsql as $$ begin new.updated_at = now(); return new; end $$;
do $$ declare t text; begin foreach t in array array['media','categories','collections','products','flavors','gift_boxes','customization_options'] loop execute format('create trigger touch before update on %I for each row execute function touch()', t); end loop; end $$;

-- Rôles
create function is_staff() returns boolean language sql stable security definer set search_path = public as $$ select exists (select 1 from profiles where id = auth.uid()) $$;
create function is_admin() returns boolean language sql stable security definer set search_path = public as $$ select exists (select 1 from profiles where id = auth.uid() and role_id = 'admin') $$;

do $$ declare t text; begin foreach t in array array['roles','profiles','media','categories','collections','products','product_variants','product_images','product_categories','product_collections','flavors','gift_boxes','customization_options','instagram_posts','homepage_sections','site_settings','requests','request_limits','audit_logs'] loop execute format('alter table %I enable row level security', t); execute format('revoke all on %I from anon', t); end loop; end $$;
grant select on media, categories, collections, product_variants, product_images, product_categories, product_collections, flavors, gift_boxes, customization_options, instagram_posts, homepage_sections, site_settings to anon;
-- La note interne n'est pas accessible aux visiteurs, même par l'API.
grant select (id,slug,name,description,occasions,price_millimes,price_status,unit,weight,format,pieces,flavor,availability,customizable,verification,publication,featured,position,source_url,source_date,updated_at) on products to anon;
grant select, insert, update, delete on all tables in schema public to authenticated; revoke all on request_limits from authenticated;

-- Lecture publique : uniquement ce qui est publié.
create policy pub on products for select to anon using (publication='publie');
create policy pub on categories for select to anon using (visible);
create policy pub on collections for select to anon using (visible and (starts_at is null or starts_at<=current_date) and (ends_at is null or ends_at>=current_date));
create policy pub on media for select to anon using (rights<>'refuse');
create policy pub on flavors for select to anon using (available); create policy pub on gift_boxes for select to anon using (available); create policy pub on customization_options for select to anon using (available);
create policy pub on homepage_sections for select to anon using (visible); create policy pub on instagram_posts for select to anon using (on_home and validated); create policy pub on site_settings for select to anon using (true);
create policy pub on product_variants for select to anon using (exists (select 1 from products p where p.id=product_id and p.publication='publie'));
create policy pub on product_images for select to anon using (exists (select 1 from products p where p.id=product_id and p.publication='publie'));
create policy pub on product_categories for select to anon using (exists (select 1 from products p where p.id=product_id and p.publication='publie'));
create policy pub on product_collections for select to anon using (exists (select 1 from products p where p.id=product_id and p.publication='publie'));

-- Équipe : un compte connecté sans profil n'a aucun droit.
do $$ declare t text; begin
  foreach t in array array['media','categories','collections','products','flavors','gift_boxes','customization_options','instagram_posts','homepage_sections'] loop
    execute format('create policy staff_read on %I for select to authenticated using (is_staff())', t); execute format('create policy staff_add on %I for insert to authenticated with check (is_staff())', t);
    execute format('create policy staff_edit on %I for update to authenticated using (is_staff()) with check (is_staff())', t); execute format('create policy admin_delete on %I for delete to authenticated using (is_admin())', t); end loop;
  foreach t in array array['product_variants','product_images','product_categories','product_collections'] loop execute format('create policy staff_all on %I for all to authenticated using (is_staff()) with check (is_staff())', t); end loop; end $$;
create policy staff_read on site_settings for select to authenticated using (is_staff()); create policy admin_write on site_settings for all to authenticated using (is_admin()) with check (is_admin());
create policy staff_read on requests for select to authenticated using (is_staff()); create policy staff_edit on requests for update to authenticated using (is_staff()) with check (is_staff());
create policy staff_read on audit_logs for select to authenticated using (is_staff()); create policy staff_add on audit_logs for insert to authenticated with check (is_staff());
create policy self on profiles for select to authenticated using (id=auth.uid() or is_admin()); create policy admin_write on profiles for all to authenticated using (is_admin()) with check (is_admin());
create policy staff_read on roles for select to authenticated using (is_staff());

-- Enregistre un produit et ses liaisons d'un seul tenant. S'exécute avec les droits de l'appelant (RLS appliquée).
create function save_product(p jsonb) returns void language plpgsql security invoker set search_path = public as $$
declare v_id text := p->>'id';
begin
  insert into products (id,slug,name,description,occasions,price_millimes,price_status,unit,weight,format,pieces,flavor,availability,customizable,verification,publication,featured,position,source_url,source_date,internal_note)
  values (v_id,p->>'slug',p->>'name',p->>'description',array(select jsonb_array_elements_text(p->'occasions')),(p->>'price_millimes')::int,p->>'price_status',p->>'unit',p->>'weight',p->>'format',(p->>'pieces')::int,p->>'flavor',p->>'availability',(p->>'customizable')::boolean,p->>'verification',p->>'publication',(p->>'featured')::boolean,(p->>'position')::float8,p->>'source_url',nullif(p->>'source_date','')::date,p->>'internal_note')
  on conflict (id) do update set slug=excluded.slug,name=excluded.name,description=excluded.description,occasions=excluded.occasions,price_millimes=excluded.price_millimes,price_status=excluded.price_status,unit=excluded.unit,weight=excluded.weight,format=excluded.format,pieces=excluded.pieces,flavor=excluded.flavor,availability=excluded.availability,customizable=excluded.customizable,verification=excluded.verification,publication=excluded.publication,featured=excluded.featured,position=excluded.position,source_url=excluded.source_url,source_date=excluded.source_date,internal_note=excluded.internal_note;
  delete from product_categories where product_id=v_id; insert into product_categories select distinct v_id, x from jsonb_array_elements_text(p->'category_ids') x;
  delete from product_collections where product_id=v_id; insert into product_collections select distinct v_id, x from jsonb_array_elements_text(p->'collection_ids') x;
  delete from product_images where product_id=v_id; insert into product_images select v_id, x, o from jsonb_array_elements_text(p->'images') with ordinality t(x,o) on conflict do nothing;
  delete from product_variants where product_id=v_id; insert into product_variants (product_id,name,price_millimes,position) select v_id, x->>'name', (x->>'price_millimes')::int, o from jsonb_array_elements(p->'variants') with ordinality t(x,o);
end $$;
revoke execute on function save_product(jsonb) from public; grant execute on function save_product(jsonb) to authenticated;

-- Seule porte d'entrée des visiteurs : cinq demandes par heure et par empreinte.
create function submit_request(r jsonb, fingerprint text) returns void language plpgsql security definer set search_path = public as $$
begin
  delete from request_limits where at < now() - interval '1 day';
  if (select count(*) from request_limits l where l.fingerprint = submit_request.fingerprint and at > now() - interval '1 hour') >= 5 then raise exception 'Trop de demandes envoyées. Réessayez dans une heure.'; end if;
  if length(r::text) > 12000 or coalesce(r->>'email','') !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' or coalesce(r->>'name','')='' then raise exception 'Demande incomplète'; end if;
  insert into request_limits (fingerprint) values (submit_request.fingerprint);
  insert into requests (kind,name,company,email,phone,subject,message,details) values (r->>'kind',r->>'name',coalesce(r->>'company',''),r->>'email',coalesce(r->>'phone',''),coalesce(r->>'subject',''),coalesce(r->>'message',''),coalesce(r->'details','{}'));
end $$;
revoke execute on function submit_request(jsonb,text) from public; grant execute on function submit_request(jsonb,text) to anon, authenticated;
