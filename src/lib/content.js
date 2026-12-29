import { useEffect, useState } from "react";
import { asset, WORKS } from "../data.js";

const env = import.meta.env ?? {};
export const SUPABASE_URL = env.VITE_SUPABASE_URL?.trim().replace(/\/+$/, "");
export const SUPABASE_KEY = env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();
export const isConfigured = Boolean(SUPABASE_URL && SUPABASE_KEY);

/* The projects in data.js, in the same shape as database rows. They seed the
   database and stand in for it whenever it cannot be reached. */
export const BUNDLED_PROJECTS = WORKS.map((w, i) => ({
  id: w.id,
  name: w.t,
  city: w.c,
  category: w.k,
  description: w.d,
  facts: w.facts,
  images: Array.from({ length: w.images }, (_, n) => asset(`works/${w.id}/${n + 1}.jpg`)),
  is_render: Boolean(w.render),
  visible: true,
  sort_order: i,
}));

/* Public pages read over plain fetch so visitors never download the Supabase
   client; only /admin loads that. */
export const fetchRows = async (path, { url = SUPABASE_URL, key = SUPABASE_KEY, get = fetch } = {}) => {
  const res = await get(`${url}/rest/v1/${path}`, {
    headers: { apikey: key },
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new Error(`Content request failed: ${res.status}`);
  return res.json();
};

export const loadProjects = async (options) => {
  if (!isConfigured && !options) return BUNDLED_PROJECTS;
  try {
    const rows = await fetchRows("projects?select=*&visible=is.true&order=sort_order,name", options);
    return rows.filter((p) => p.images.length > 0);
  } catch {
    return BUNDLED_PROJECTS;
  }
};

/* Unlike projects, a failure here is reported: saying "no openings" when we
   simply could not check would turn applicants away. */
export const loadVacancies = async (options) => {
  if (!isConfigured && !options) return [];
  return fetchRows("vacancies?select=*&status=eq.open&order=sort_order,position", options);
};

export const useContent = (load) => {
  const [state, setState] = useState({ data: null, failed: false });
  useEffect(() => {
    let live = true;
    load().then(
      (data) => live && setState({ data, failed: false }),
      () => live && setState({ data: [], failed: true })
    );
    return () => {
      live = false;
    };
  }, [load]);
  return state;
};
