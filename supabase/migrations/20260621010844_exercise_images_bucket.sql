insert into storage.buckets (id, name, public)
values ('exercise-images', 'exercise-images', true)
on conflict (id) do nothing;

create policy "exercise_images_read_all" on storage.objects
  for select using (bucket_id = 'exercise-images');
