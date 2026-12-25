-- v265 comprobacion filas reales (sin endpoints ni datos personales)
grant select, insert, update, delete on public.push_subscriptions to authenticated;
grant select, insert, update, delete on public.push_subscriptions to service_role;
select count(*) as filas_push, max(updated_at) as ultima_fila from public.push_subscriptions;
