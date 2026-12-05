import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { ArrowRight } from "lucide-react";
import { API, PROJECT_TYPES } from "../data";

const EMPTY = {
  name: "",
  phone: "",
  email: "",
  project_type: "",
  location: "",
  budget: "",
  message: "",
};

export const LeadForm = ({ kind = "contact", testId = "lead-form" }) => {
  const [form, setForm] = useState(EMPTY);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  if (sent) {
    return (
      <div data-testid={`${testId}-success`} className="py-10">
        <p className="f-bodoni text-4xl">Thank you.</p>
        <p className="mt-3 text-sm text-[var(--muted)]">
          Your enquiry has reached our studio. We will call you back shortly.
        </p>
        <button
          data-testid={`${testId}-again`}
          onClick={() => setSent(false)}
          className="mt-6 f-cafe uppercase text-xs tracking-[0.2em] underline underline-offset-4"
        >
          Send another
        </button>
      </div>
    );
  }

  const isProject = kind === "project";

  const submit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      const payload = Object.fromEntries(
        Object.entries({ ...form, kind }).filter(([, v]) => v !== "")
      );
      await axios.post(`${API}/leads`, payload);
      setSent(true);
      setForm(EMPTY);
      toast.success("Thank you. Our studio will get in touch shortly.");
    } catch {
      toast.error("Could not send. Please check your details and try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <form
      data-testid={testId}
      onSubmit={submit}
      className="grid sm:grid-cols-2 gap-x-8 gap-y-4"
    >
      <input
        required
        className="field"
        placeholder="Full name *"
        value={form.name}
        onChange={set("name")}
        data-testid={`${testId}-name`}
      />
      <input
        required
        className="field"
        placeholder="Phone *"
        value={form.phone}
        onChange={set("phone")}
        data-testid={`${testId}-phone`}
      />
      <input
        type="email"
        className="field"
        placeholder="Email"
        value={form.email}
        onChange={set("email")}
        data-testid={`${testId}-email`}
      />
      {isProject ? (
        <select
          className="field"
          value={form.project_type}
          onChange={set("project_type")}
          data-testid={`${testId}-type`}
        >
          <option value="">Project type</option>
          {PROJECT_TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      ) : (
        <input
          className="field"
          placeholder="City"
          value={form.location}
          onChange={set("location")}
          data-testid={`${testId}-location`}
        />
      )}
      {isProject && (
        <>
          <input
            className="field"
            placeholder="Site location"
            value={form.location}
            onChange={set("location")}
            data-testid={`${testId}-location`}
          />
          <input
            className="field"
            placeholder="Approx. budget"
            value={form.budget}
            onChange={set("budget")}
            data-testid={`${testId}-budget`}
          />
        </>
      )}
      <textarea
        rows={3}
        className="field sm:col-span-2 resize-none"
        placeholder={isProject ? "Tell us about your project" : "Your message"}
        value={form.message}
        onChange={set("message")}
        data-testid={`${testId}-message`}
      />
      <button
        disabled={sending}
        data-testid={`${testId}-submit`}
        className="group sm:col-span-2 justify-self-start mt-3 inline-flex items-center gap-3 bg-black text-white f-cafe uppercase tracking-[0.16em] text-xs px-7 py-4 rounded-full transition-[background-color,transform] duration-300 hover:-translate-y-0.5 disabled:opacity-60"
      >
        {sending ? "Sending…" : isProject ? "Start my project" : "Send enquiry"}
        <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
      </button>
    </form>
  );
};

export const Newsletter = ({ dark = false }) => {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const { data } = await axios.post(`${API}/newsletter`, { email });
      toast.success(data?.already ? "You are already subscribed." : "Subscribed. Thank you.");
      setEmail("");
    } catch {
      toast.error("Please enter a valid email address.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div data-testid="newsletter" className={dark ? "text-white" : ""}>
      <p
        className={
          "f-cafe uppercase tracking-[0.3em] text-xs " +
          (dark ? "text-zinc-400" : "text-[var(--muted)]")
        }
      >
        Newsletter
      </p>
      <p className="f-bodoni text-3xl sm:text-4xl mt-2">Projects, ideas and studio news.</p>
      <form onSubmit={submit} className="mt-5 flex items-end gap-4 max-w-md">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email"
          className={
            "field " +
            (dark ? "text-white border-white/40 focus:border-white placeholder:text-zinc-400" : "")
          }
          data-testid="newsletter-email"
        />
        <button
          disabled={busy}
          data-testid="newsletter-submit"
          className={
            "shrink-0 f-cafe uppercase text-xs tracking-[0.2em] pb-3 border-b " +
            (dark ? "border-white" : "border-black")
          }
        >
          {busy ? "…" : "Subscribe"}
        </button>
      </form>
    </div>
  );
};
