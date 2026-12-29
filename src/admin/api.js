import { createClient } from "@supabase/supabase-js";
import { isConfigured, SUPABASE_KEY, SUPABASE_URL } from "../lib/content";

export const supabase = isConfigured ? createClient(SUPABASE_URL, SUPABASE_KEY) : null;

const BUCKET = "project-images";
const bucket = () => supabase.storage.from(BUCKET);

const check = ({ data, error }) => {
  if (error) throw error;
  return data;
};

/* The database's own rules hide rows from people without access instead of
   raising an error, so a write that touched nothing has to be caught here. */
const checkChanged = (result) => {
  const rows = check(result);
  if (!rows.length) throw new Error("Nothing was changed. Please sign in again and retry.");
  return rows[0];
};

export const signIn = async (email, password) =>
  check(await supabase.auth.signInWithPassword({ email, password }));

export const isAdmin = async () => check(await supabase.rpc("is_admin")) === true;

export const list = async (table) => check(await supabase.from(table).select("*").order("sort_order"));

export const insertRow = async (table, row) => checkChanged(await supabase.from(table).insert(row).select());

export const updateRow = async (table, id, row) =>
  checkChanged(await supabase.from(table).update(row).eq("id", id).select());

export const deleteRow = async (table, id) =>
  checkChanged(await supabase.from(table).delete().eq("id", id).select());

export const uploadPhoto = async (projectId, blob) => {
  const path = `${projectId}/${crypto.randomUUID()}.jpg`;
  check(await bucket().upload(path, blob, { contentType: "image/jpeg", cacheControl: "31536000" }));
  return bucket().getPublicUrl(path).data.publicUrl;
};

/* Photos that shipped with the site live in /assets and are left alone. A
   failed clean-up only leaves an unused file behind, so it is not an error. */
export const removePhotos = async (urls) => {
  const marker = `/storage/v1/object/public/${BUCKET}/`;
  const paths = urls.filter((u) => u.includes(marker)).map((u) => u.split(marker)[1]);
  if (paths.length) await bucket().remove(paths).catch(() => {});
};
