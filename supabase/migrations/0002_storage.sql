-- Médiathèque : lecture publique, écriture réservée à l'équipe.
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types) values ('media','media',true,41943040,array['image/webp','image/png','image/jpeg','video/mp4','video/webm']) on conflict do nothing;
create policy media_add on storage.objects for insert to authenticated with check (bucket_id='media' and public.is_staff());
create policy media_edit on storage.objects for update to authenticated using (bucket_id='media' and public.is_staff());
create policy media_read on storage.objects for select to authenticated using (bucket_id='media' and public.is_staff());
create policy media_del on storage.objects for delete to authenticated using (bucket_id='media' and public.is_admin());
