import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { API } from "../data";
import { Logo } from "../components/Layout";

const Table = ({ rows, cols, testId }) => (
  <div className="overflow-x-auto mt-6">
    <table data-testid={testId} className="w-full text-sm">
      <thead>
        <tr className="text-left border-b border-black">
          {cols.map((c) => (
            <th key={c} className="py-2 pr-4 f-cafe uppercase text-xs tracking-wider">
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.length === 0 && (
          <tr>
            <td className="py-6 text-[var(--muted)]" colSpan={cols.length}>
              Nothing yet.
            </td>
          </tr>
        )}
        {rows.map((row) => (
          <tr key={row.id} className="border-b border-black/10 align-top">
            {cols.map((c) => (
              <td key={c} className="py-3 pr-4 whitespace-pre-wrap">
                {c === "created_at" ? new Date(row[c]).toLocaleString() : (row[c] ?? "—")}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default function Admin() {
  const [key, setKey] = useState("");
  const [data, setData] = useState(null);
  const [tab, setTab] = useState("leads");

  const load = async (e) => {
    e?.preventDefault();
    try {
      const cfg = { headers: { "X-Admin-Key": key } };
      const [leads, subs] = await Promise.all([
        axios.get(`${API}/admin/leads`, cfg),
        axios.get(`${API}/admin/subscribers`, cfg),
      ]);
      setData({
        leads: Array.isArray(leads.data) ? leads.data : [],
        subs: Array.isArray(subs.data) ? subs.data : [],
      });
    } catch {
      toast.error("Wrong password");
    }
  };

  return (
    <div data-testid="admin-page" className="min-h-screen bg-white px-6 sm:px-10 py-6">
      <Logo />
      {data ? (
        <div className="mt-10">
          <div className="flex gap-3 items-center">
            {[
              ["leads", `Leads (${data.leads.length})`],
              ["subs", `Subscribers (${data.subs.length})`],
            ].map(([id, label]) => (
              <button
                key={id}
                data-testid={`admin-tab-${id}`}
                onClick={() => setTab(id)}
                className={
                  "f-cafe uppercase text-xs tracking-wider px-4 py-2 rounded-[3px] " +
                  (tab === id ? "bg-[var(--pill-active)] text-white" : "bg-black text-white")
                }
              >
                {label}
              </button>
            ))}
            <button data-testid="admin-refresh" onClick={load} className="ml-auto text-xs underline">
              Refresh
            </button>
          </div>
          {tab === "leads" ? (
            <Table
              testId="admin-leads-table"
              rows={data.leads}
              cols={[
                "created_at",
                "kind",
                "name",
                "phone",
                "email",
                "project_type",
                "location",
                "budget",
                "message",
              ]}
            />
          ) : (
            <Table testId="admin-subs-table" rows={data.subs} cols={["created_at", "email"]} />
          )}
        </div>
      ) : (
        <form onSubmit={load} className="max-w-sm mt-20">
          <h1 className="f-bodoni text-4xl">Lead inbox</h1>
          <input
            type="password"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            placeholder="Admin password"
            className="field mt-6"
            data-testid="admin-password"
          />
          <button
            data-testid="admin-login"
            className="mt-6 bg-black text-white f-cafe uppercase text-xs tracking-[0.2em] px-6 py-3 rounded-full"
          >
            Open
          </button>
        </form>
      )}
    </div>
  );
}
