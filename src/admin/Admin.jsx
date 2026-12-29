import { useCallback, useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Plus } from "lucide-react";
import { toast } from "sonner";
import { asset } from "../data";
import { scrollToTop } from "../lib/scroll";
import { isAdmin, list, signIn, supabase, updateRow } from "./api";
import { move } from "./helpers";
import ProjectEditor from "./ProjectEditor";
import VacancyEditor from "./VacancyEditor";
import { Badge, Button, Field, IconButton } from "./ui";

const TABS = {
  projects: { label: "Projects", add: "Add project", page: "/our-works", empty: "No projects yet." },
  vacancies: { label: "Vacancies", add: "Add vacancy", page: "/careers", empty: "No vacancies yet." },
};

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await signIn(email.trim(), password);
    } catch (err) {
      setError(
        err.code === "invalid_credentials"
          ? "That email and password do not match."
          : "Could not sign in. Please check your connection and try again."
      );
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} data-testid="admin-login" className="max-w-sm mx-auto space-y-5 pt-10">
      <h1 className="f-bodoni text-4xl">Sign In</h1>
      <Field label="Email" type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} />
      <Field label="Password" type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
      {error && (
        <p role="alert" className="text-sm text-[#a3271f]">
          {error}
        </p>
      )}
      <Button type="submit" disabled={busy} className="w-full">
        {busy ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
};

const Row = ({ table, row, first, last, busy, onMove, onEdit }) => {
  const isProject = table === "projects";
  const name = isProject ? row.name : row.position;
  const on = isProject ? row.visible : row.status === "open";
  return (
    <li className="flex flex-wrap sm:flex-nowrap items-center gap-4 py-4 border-b border-black/15">
      {isProject && (
        <span className="w-24 aspect-[3/2] shrink-0 bg-[#e5e5e5] overflow-hidden">
          {row.images[0] && <img src={row.images[0]} alt="" className="w-full h-full object-cover" />}
        </span>
      )}
      <div className="flex-1 min-w-[150px]">
        <p className="text-base leading-snug">{name}</p>
        <p className="text-sm text-[var(--muted)] mb-2">
          {(isProject ? [row.city, row.category] : [row.location, row.type]).filter(Boolean).join(" · ")}
        </p>
        <Badge on={on}>{isProject ? (on ? "On website" : "Hidden") : on ? "Open" : "Closed"}</Badge>
      </div>
      <div className="flex gap-2">
        <IconButton label={`Move ${name} up`} disabled={first || busy} onClick={() => onMove(-1)}>
          <ArrowUp size={16} />
        </IconButton>
        <IconButton label={`Move ${name} down`} disabled={last || busy} onClick={() => onMove(1)}>
          <ArrowDown size={16} />
        </IconButton>
        <Button kind="plain" aria-label={`Edit ${name}`} onClick={onEdit}>
          Edit
        </Button>
      </div>
    </li>
  );
};

const Dashboard = () => {
  const [table, setTable] = useState("projects");
  const [rows, setRows] = useState(null);
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [editing, setEditing] = useState(null); // a row, "new", or null
  const tab = TABS[table];

  const load = useCallback(async () => {
    setFailed(false);
    try {
      setRows(await list(table));
    } catch {
      setFailed(true);
    }
  }, [table]);

  useEffect(() => {
    setRows(null);
    load();
  }, [load]);

  const open = (value) => {
    setEditing(value);
    scrollToTop();
  };

  const reorder = async (index, by) => {
    const next = move(rows, index, by).map((r, i) => ({ ...r, sort_order: i }));
    setBusy(true);
    setRows(next);
    try {
      const before = new Map(rows.map((r) => [r.id, r.sort_order]));
      for (const r of next)
        if (before.get(r.id) !== r.sort_order) await updateRow(table, r.id, { sort_order: r.sort_order });
    } catch {
      toast.error("The new order was not saved. Please try again.");
      await load();
    }
    setBusy(false);
  };

  if (editing) {
    const row = editing === "new" ? undefined : editing;
    const shared = {
      onClose: () => open(null),
      onSaved: (message) => {
        toast(message);
        open(null);
        load();
      },
    };
    return table === "projects" ? (
      <ProjectEditor project={row} projects={rows} {...shared} />
    ) : (
      <VacancyEditor vacancy={row} vacancies={rows} {...shared} />
    );
  }

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2">
          {Object.entries(TABS).map(([key, { label }]) => (
            <Button key={key} kind={key === table ? "primary" : "plain"} aria-pressed={key === table} onClick={() => setTable(key)}>
              {label}
            </Button>
          ))}
        </div>
        <Button disabled={!rows} onClick={() => open("new")}>
          <Plus size={16} /> {tab.add}
        </Button>
      </div>

      {failed ? (
        <div role="alert" className="py-10">
          <p className="mb-4">{tab.label} could not be loaded.</p>
          <Button kind="plain" onClick={load}>
            Try again
          </Button>
        </div>
      ) : !rows ? (
        <p role="status" className="py-10">
          Loading…
        </p>
      ) : (
        <>
          {rows.length === 0 && <p className="py-10">{tab.empty}</p>}
          <ul data-testid="rows" className="mt-6 border-t border-black/15">
            {rows.map((row, i) => (
              <Row
                key={row.id}
                table={table}
                row={row}
                first={i === 0}
                last={i === rows.length - 1}
                busy={busy}
                onMove={(by) => reorder(i, by)}
                onEdit={() => open(row)}
              />
            ))}
          </ul>
          <a href={tab.page} target="_blank" rel="noreferrer" className="inline-flex items-center min-h-[44px] mt-4 text-sm underline underline-offset-4">
            View this page on the website
          </a>
        </>
      )}
    </>
  );
};

/* This only decides what to show. The database checks every read and write
   itself, so getting past this screen gives nobody any access. */
const Gate = ({ user }) => {
  const [access, setAccess] = useState("checking");

  const checkAccess = useCallback(() => {
    setAccess("checking");
    isAdmin().then(
      (ok) => setAccess(ok ? "yes" : "no"),
      () => setAccess("failed")
    );
  }, []);
  useEffect(checkAccess, [checkAccess, user]);

  if (access === "yes") return <Dashboard />;
  if (access === "checking") return <p role="status">Checking access…</p>;
  if (access === "no") return <p role="alert">This account does not have admin access.</p>;
  return (
    <div role="alert">
      <p className="mb-4">Your access could not be checked.</p>
      <Button kind="plain" onClick={checkAccess}>
        Try again
      </Button>
    </div>
  );
};

export default function Admin() {
  const [session, setSession] = useState(undefined);

  useEffect(() => {
    const tag = document.createElement("meta");
    tag.name = "robots";
    tag.content = "noindex";
    document.head.append(tag);
    return () => tag.remove();
  }, []);

  useEffect(() => {
    if (!supabase) return undefined;
    const { data } = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
    return () => data.subscription.unsubscribe();
  }, []);

  return (
    <div data-testid="admin-page" className="min-h-screen bg-[var(--mist)]">
      <header className="sticky top-0 z-40 bg-white border-b border-black/15">
        <div className="max-w-5xl mx-auto flex items-center justify-between h-[68px] px-5">
          <a href="/" aria-label="PGSA website">
            <img src={asset("logo-dark.png")} alt="PGSA" className="h-9 w-auto" />
          </a>
          {session && (
            <Button kind="plain" onClick={() => supabase.auth.signOut({ scope: "local" })}>
              Sign out
            </Button>
          )}
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-5 py-8 pb-24">
        {!supabase ? (
          <p>The admin portal is not connected yet. See supabase/ADMIN_SETUP.md.</p>
        ) : session === undefined ? (
          <p role="status">Loading…</p>
        ) : session ? (
          <Gate user={session.user.id} />
        ) : (
          <Login />
        )}
      </main>
    </div>
  );
}
