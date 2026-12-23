import { useState } from "react";
import { toast } from "sonner";
import { ArrowRight } from "lucide-react";
import { EMAIL, MAIN_PHONE, PROJECT_TYPES } from "../data";

const EMPTY = {
  name: "",
  phone: "",
  email: "",
  project_type: "",
  location: "",
  budget: "",
  message: "",
};

/* The site has no backend: forms hand over to the visitor's own email app with
   the message already written. They still have to press send there. */
const mailto = (subject, lines) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\r\n"))}`;

const enquiryLink = (form, isProject) =>
  mailto(
    `${isProject ? "Project enquiry" : "Website enquiry"}: ${form.name}`,
    [
      ["Name", form.name],
      ["Phone", form.phone],
      ["Email", form.email],
      ["Project type", form.project_type],
      ["Location", form.location],
      ["Budget", form.budget],
      ["Message", form.message],
    ]
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}: ${v}`)
  );

export const LeadForm = ({ kind = "contact", testId = "lead-form" }) => {
  const [form, setForm] = useState(EMPTY);
  const [opened, setOpened] = useState(false);
  const isProject = kind === "project";

  const submit = (e) => {
    e.preventDefault();
    window.location.href = enquiryLink(form, isProject);
    setOpened(true);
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
      <button
        data-testid={`${testId}-submit`}
        className="group sm:col-span-2 justify-self-start mt-3 inline-flex items-center gap-3 bg-black text-white f-cafe uppercase tracking-[0.16em] text-xs px-7 py-4 rounded-full transition-[background-color,transform] duration-300 hover:-translate-y-0.5"
      >
        {isProject ? "Start My Project" : "Send Enquiry"}
        <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
      </button>
      <p data-testid={`${testId}-note`} role="status" className="sm:col-span-2 text-sm leading-relaxed text-[var(--muted)]">
        {opened ? (
          <>
            Your enquiry is ready in your email app. Please press send there. If it did not open,
            write to{" "}
            <a className="underline underline-offset-4" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>{" "}
            or call{" "}
            <a className="underline underline-offset-4 whitespace-nowrap" href={`tel:${MAIN_PHONE.tel}`}>
              {MAIN_PHONE.label}
            </a>
            .
          </>
        ) : (
          "This opens your email app with your enquiry ready to send."
        )}
      </p>
    </form>
  );
};

export const Newsletter = () => {
  const [email, setEmail] = useState("");

  const submit = (e) => {
    e.preventDefault();
    window.location.href = mailto("Newsletter subscription", [
      `Please add ${email} to the PGSA newsletter.`,
    ]);
    toast("Please press send in your email app to subscribe.");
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
          data-testid="newsletter-submit"
          className="shrink-0 min-h-[44px] f-cafe uppercase text-xs tracking-[0.2em] border-b border-black"
        >
          Subscribe
        </button>
      </form>
    </div>
  );
};
