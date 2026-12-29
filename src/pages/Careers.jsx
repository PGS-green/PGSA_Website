import { ArrowUpRight } from "lucide-react";
import { EMAIL } from "../data";
import { Page } from "../components/Layout";
import { FadeIn, SplitLines } from "../components/motion";
import { loadVacancies, useContent } from "../lib/content";

const applyLink = (position) => {
  const body = [
    position ? `I would like to apply for: ${position}` : "I would like to be considered for future openings.",
    "",
    "Name:",
    "Phone:",
    "",
    "My resume and portfolio are attached.",
  ].join("\r\n");
  const subject = position ? `Application: ${position}` : "General application";
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

const ApplyButton = ({ position }) => (
  <a
    href={applyLink(position)}
    aria-label={position ? `Apply now for ${position}` : undefined}
    className="group w-fit inline-flex items-center gap-2 bg-black text-white f-cafe uppercase tracking-[0.14em] text-xs px-6 min-h-[44px] rounded-full transition-colors duration-300 hover:bg-[#2b2b2b]"
  >
    Apply Now
    <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:rotate-45" />
  </a>
);

const Vacancy = ({ position, location, type, description, eligibility = [] }) => (
  <li className="py-8 border-b border-black/20 grid lg:grid-cols-[1fr_1.4fr_auto] gap-5 lg:gap-12 items-start">
    <div>
      <h3 className="f-bodoni text-3xl leading-tight">{position}</h3>
      <p className="mt-2 text-sm text-[var(--muted)]">{[location, type].filter(Boolean).join(" · ")}</p>
    </div>
    <div className="text-[15px] leading-relaxed">
      {description && <p className="mb-4">{description}</p>}
      {eligibility.length > 0 && (
        <>
          <p className="text-sm text-[var(--muted)]">Eligibility</p>
          <ul className="mt-1 list-disc pl-5 space-y-1">
            {eligibility.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        </>
      )}
    </div>
    <ApplyButton position={location ? `${position}, ${location}` : position} />
  </li>
);

export default function Careers() {
  const { data: open, failed } = useContent(loadVacancies);

  return (
    <Page testId="careers-page">
      <section className="px-6 sm:px-10 lg:px-16 pt-6 pb-20">
        <h1 className="f-bodoni text-5xl lg:text-6xl">
          <SplitLines lines={["Join Our Team"]} delay={0.15} />
        </h1>
        <FadeIn delay={0.35} className="mt-4 text-[15px] leading-relaxed text-[var(--muted)] max-w-xl">
          Work with our architects, interior designers and engineers in Trichy and Chennai on homes,
          hospitals, hotels and institutions.
        </FadeIn>

        <FadeIn delay={0.5} className="mt-12">
          <h2 className="f-bodoni text-3xl lg:text-4xl pb-5 border-b border-black">Current Openings</h2>
          {open?.length > 0 ? (
            <ul data-testid="vacancies">
              {open.map((v) => (
                <Vacancy key={v.id} {...v} />
              ))}
            </ul>
          ) : (
            <p data-testid="no-vacancies" role="status" className="py-8 text-[15px] border-b border-black/20">
              {!open
                ? "Loading openings…"
                : failed
                  ? "We could not load the current openings. Please try again, or email us to ask."
                  : "There are no openings at the moment."}
            </p>
          )}
        </FadeIn>

        <FadeIn delay={0.6} className="mt-12 max-w-xl">
          <h2 className="f-bodoni text-3xl">How to Apply</h2>
          <p className="mt-3 text-[15px] leading-relaxed">
            Email your resume and portfolio to{" "}
            <a href={`mailto:${EMAIL}`} className="underline underline-offset-4">
              {EMAIL}
            </a>
            . Apply Now opens your email app with the message started. Please attach both files before
            you send it.
          </p>
          {open?.length === 0 && (
            <>
              <p className="mt-3 mb-5 text-[15px] leading-relaxed">
                You can still send us your details for future openings.
              </p>
              <ApplyButton />
            </>
          )}
        </FadeIn>
      </section>
    </Page>
  );
}
