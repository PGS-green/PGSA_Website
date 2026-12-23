import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { ArrowRight } from "lucide-react";
import { API, EMAIL, MAIN_PHONE, PROJECT_TYPES } from "../data";

const EMPTY = {
  name: "",
  phone: "",
  email: "",
  project_type: "",
  location: "",
  budget: "",
  message: "",
  website: "", // honeypot: people never see it, bots fill it in
};

/* Resolves only when the server confirms the email was accepted. A plain 200 is
   not enough: a misrouted request can come back as the site's own HTML. */
const send = async (payload) => {
  const { data } = await axios.post(`${API}/leads`, payload);
  if (data?.ok !== true) throw new Error("Enquiry was not confirmed");
};

const mailtoFor = (form, isProject) => {
  const lines = [
    ["Name", form.name],
    ["Phone", form.phone],
    ["Email", form.email],
    ["Project type", form.project_type],
    ["Location", form.location],
    ["Budget", form.budget],
    ["Message", form.message],
  ]
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`);
  const subject = isProject ? "Project enquiry" : "Website enquiry";
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
};

export const LeadForm = ({ kind = "contact", testId = "lead-form" }) => {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed
  const isProject = kind === "project";

  if (status === "sent") {
    return (
      <div data-testid={`${testId}-success`} role="status" className="py-10">
        <p className="f-bodoni text-4xl">Thank you.</p>
        <p className="mt-3 text-sm text-[var(--muted)]">
          Your enquiry has been sent to our studio. We will call you back shortly.
        </p>
        <button
          type="button"
          data-testid={`${testId}-again`}
          onClick={() => setStatus("idle")}
          className="mt-4 min-h-[44px] text-sm underline underline-offset-4"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await send({ ...form, kind });
      setForm(EMPTY);
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  const bind = (key, label) => ({
    name: key,
    "aria-label": label.replace(" *", ""),
    placeholder: label,
    className: "field",
    value: form[key],
    onChange: (e) => setForm({ ...form, [key]: e.target.value }),
    "data-testid": `${testId}-${key === "project_type" ? "type" : key}`,
  });

  return (
    <form
      data-testid={testId}
      onSubmit={submit}
      className="relative grid sm:grid-cols-2 gap-x-8 gap-y-4"
    >
      <input required maxLength={120} autoComplete="name" {...bind("name", "Full name *")} />
      <input required type="tel" maxLength={40} autoComplete="tel" {...bind("phone", "Phone *")} />
      <input type="email" maxLength={200} autoComplete="email" {...bind("email", "Email")} />
      {isProject ? (
        <select {...bind("project_type", "Project type")}>
          <option value="">Project type</option>
          {PROJECT_TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      ) : (
        <input maxLength={200} {...bind("location", "City")} />
      )}
      {isProject && (
        <>
          <input maxLength={200} {...bind("location", "Site location")} />
          <input maxLength={100} {...bind("budget", "Approximate budget")} />
        </>
      )}
      <textarea
        rows={3}
        maxLength={4000}
        {...bind("message", isProject ? "Tell us about your project" : "Your message")}
        className="field sm:col-span-2 resize-none"
      />
      <input
        {...bind("website", "Leave this empty")}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      {status === "failed" && (
        <p data-testid={`${testId}-error`} role="alert" className="sm:col-span-2 text-sm leading-relaxed">
          Your enquiry could not be sent. Please{" "}
          <a className="underline underline-offset-4" href={mailtoFor(form, isProject)}>
            email it to {EMAIL}
          </a>{" "}
          or call{" "}
          <a className="underline underline-offset-4 whitespace-nowrap" href={`tel:${MAIN_PHONE.tel}`}>
            {MAIN_PHONE.label}
          </a>
          .
        </p>
      )}
      <button
        disabled={status === "sending"}
        data-testid={`${testId}-submit`}
        className="group sm:col-span-2 justify-self-start mt-3 inline-flex items-center gap-3 bg-black text-white f-cafe uppercase tracking-[0.16em] text-xs px-7 py-4 rounded-full transition-[background-color,transform] duration-300 hover:-translate-y-0.5 disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : isProject ? "Start My Project" : "Send Enquiry"}
        <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
      </button>
    </form>
  );
};

export const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await send({ kind: "newsletter", email });
      toast.success("Thank you for subscribing.");
      setEmail("");
    } catch {
      toast.error(`We could not subscribe you. Please email ${EMAIL}.`);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div data-testid="newsletter">
      <p className="f-cafe uppercase tracking-[0.3em] text-xs text-[var(--muted)]">Newsletter</p>
      <p className="f-bodoni text-3xl sm:text-4xl mt-2">Projects, ideas and studio news.</p>
      <form onSubmit={submit} className="mt-5 flex items-end gap-4 max-w-md">
        <input
          type="email"
          required
          maxLength={200}
          autoComplete="email"
          aria-label="Your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email"
          className="field"
          data-testid="newsletter-email"
        />
        <button
          disabled={busy}
          data-testid="newsletter-submit"
          className="shrink-0 min-h-[44px] f-cafe uppercase text-xs tracking-[0.2em] border-b border-black"
        >
          {busy ? "…" : "Subscribe"}
        </button>
      </form>
    </div>
  );
};
