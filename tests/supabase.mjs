import { readdirSync, readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";

const dir = new URL("../supabase/migrations/", import.meta.url);
export const ADMIN = "00000000-0000-0000-0000-000000000001";
export const STRANGER = "00000000-0000-0000-0000-000000000002";

/* A real Postgres engine with the few parts of Supabase the migration relies
   on, including its habit of granting everything on new tables by default. */
export const createDatabase = async ({ upgrade = false } = {}) => {
  const db = new PGlite();
  await db.exec(`
    create role anon; create role authenticated;
    create schema auth; create schema storage;
    create table auth.users (id uuid primary key, email text);
    create function auth.uid() returns uuid language sql stable
      as $$ select nullif(current_setting('request.jwt.sub', true), '')::uuid $$;
    create table storage.buckets (id text primary key, name text, public boolean, file_size_limit bigint, allowed_mime_types text[]);
    create table storage.objects (id uuid primary key default gen_random_uuid(), bucket_id text, name text);
    alter table storage.objects enable row level security;
    grant usage on schema public, auth, storage to anon, authenticated;
    grant all on storage.objects to anon, authenticated;
    alter default privileges in schema public grant all on tables to anon, authenticated;
    alter default privileges in schema public grant execute on functions to anon, authenticated;
    insert into auth.users values ('${ADMIN}'), ('${STRANGER}');
  `);
  const [august, portal] = readdirSync(dir).sort().map((f) => readFileSync(new URL(f, dir), "utf8"));
  if (upgrade) {
    await db.exec(august);
    await db.exec(`insert into public.admins (user_id, username) values ('${ADMIN}', 'admin')`);
  }
  await db.exec(portal);
  if (!upgrade) await db.exec(`insert into public.admins values ('${ADMIN}')`);
  return db;
};

export const as = (db, user, sql, params) =>
  db.transaction(async (tx) => {
    await tx.query("select set_config('request.jwt.sub', $1, true)", [user ?? ""]);
    await tx.exec(`set local role ${user ? "authenticated" : "anon"}`);
    return tx.query(sql, params);
  });
