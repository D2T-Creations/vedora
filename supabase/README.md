# Supabase backend

Supabase is the initial backend for Gita Reels: PostgreSQL, Auth, Storage and Edge Functions.

- `migrations/`: versioned database schema and RLS policies.
- `functions/`: trusted server-side operations.
- `seed/`: validated, licensed content import/seed scripts.

Do not put service-role keys in the mobile or web clients. Configure separate development/staging/production projects and keep secrets out of Git.
